// Second Brain Apps Script reference adapter, optional and OFF by default.
// Set SB_CW_SHEET_ID and SB_CW_IANA_ZONE in Script Properties in your OWN
// authorized installation. Use the documented private sheet schemas.
// This worker never contacts a person or directly mutates Tasks; only queues
// one deterministic silent repair timer into an existing authorized engine.
function cwParseControlRows(rows) {
  const keys=["mode","scan_interval_minutes","repair_grace_seconds","check_request_id","schema_version"];
  if(!Array.isArray(rows)||rows.length!==keys.length||keys.some(k=>rows.filter(r=>r[0]===k).length!==1))return null;
  const get=k=>rows.find(r=>r[0]===k)[1],mode=get("mode"),interval=Number(get("scan_interval_minutes")),grace=Number(get("repair_grace_seconds")),request=get("check_request_id")||"";
  if(!["ARMED","OFF"].includes(mode)||!Number.isInteger(interval)||interval<5||interval>60||interval%5||!Number.isInteger(grace)||grace<120||grace>900||!/^[-A-Za-z0-9_]{0,64}$/.test(request)||String(get("schema_version"))!=="1")return null;
  return {mode,interval,graceMs:grace*1000,request};
}

function cwShouldScan(cfg,previous,now) {
  if(!cfg)return "CONTROL_INVALID";
  if(cfg.mode==="OFF")return "CONTROL_OFF";
  const forced=cfg.request&&cfg.request!==previous[5];
  if(cfg.interval>5&&!forced&&previous[1]!=="CONTROL_OFF"&&previous[1]!=="CONTROL_INVALID"&&Date.parse(now)-Date.parse(previous[0])<cfg.interval*60000-60000)return "WAIT_INTERVAL";
  return "SCAN";
}

function cwClassify(x) {
  const now=Date.parse(x.now),day=x.day,r=x.state,graceMs=Number.isFinite(x.graceMs)?x.graceMs:240000;
  if(!Number.isFinite(now))return "INVALID_CLOCK";
  if(!r||r[1]!==day)return x.localTime<"04:10"?"QUIET_BEFORE_PLAN":"MISSING_DAY_STATE";
  const mode=r[3],scope=r[4],grace=Date.parse(r[6]),expiry=Date.parse(r[11]);
  if(!r[0]||!r[2]||!r[10]||!Number.isFinite(grace)||(r[11]&&!Number.isFinite(expiry)))return "MALFORMED_STATE";
  if(r[11]&&now>=expiry)return "STATE_EXPIRED";
  if(mode==="QUIET")return r[9]?"INTENTIONAL_QUIET":"MALFORMED_STATE";
  const pauses=x.overrides||[],ended=new Set(pauses.filter(a=>a[1]==="PAUSE_END").map(a=>a[6]));
  const covered=pauses.some(a=>{if(a[1]!=="PAUSE_SET"||ended.has(a[0])||!a[7])return false;
    const start=Date.parse(a[4]),end=a[5]?Date.parse(a[5]):NaN;
    if(!Number.isFinite(start)||start>now||(a[5]&&(!Number.isFinite(end)||end<=now)))return false;
    return a[3]==="ALL_USER_PROMPTS"||a[3]===scope||(a[3]==="DISCRETIONARY_AND_ROUTINE_PROMPTS"&&["HOUSEHOLD","STUDY","ROUTINE_PROMPTS"].includes(scope));
  });
  if(covered)return "PAUSE_SCOPE_ACTIVE";
  if(now<grace)return "TRANSITION_GRACE";
  if(mode==="PANEL_EXPECTED")return "PANEL_NOT_VERIFIED";
  if(!["AWAITING_CHOICE","ACTIVE","BREAK_TIMED","AWAITING_RESPONSE","WAKE_READY"].includes(mode))return "MALFORMED_STATE";
  const mirrorAt=Date.parse(x.mirrorAt);if(!Number.isFinite(mirrorAt)||now-mirrorAt>180000)return "MIRROR_STALE";
  let ids;try{ids=JSON.parse(r[7])}catch(_){return "MALFORMED_STATE"}
  if(!Array.isArray(ids)||ids.length===0||ids.length>8||new Set(ids).size!==ids.length)return "MALFORMED_STATE";
  for(const id of ids){const matches=x.tasks.filter(t=>t[0]===id&&t[2]===day);if(matches.length!==1)return "PANEL_GAP";
    if(matches[0][3]==="completed"){const completion=Date.parse(matches[0][4]);return Number.isFinite(completion)&&now-completion<graceMs?"RESPONSE_GRACE":"UNPROCESSED_RESPONSE"}
    if(matches[0][3]!=="needsAction")return "PANEL_GAP"}
  const open=x.tasks.filter(t=>t[2]===day&&t[3]==="needsAction");
  if(open.length>8)return "PANEL_OVER_CAP";
  if(open.some(t=>!ids.includes(t[0])))return "PANEL_EXTRA";
  if(x.tasks.some(t=>t[3]==="needsAction"&&/^\d{4}-\d\d-\d\d$/.test(t[2])&&t[2]<day))return "STALE_DAY_ROW";
  if(["AWAITING_CHOICE","WAKE_READY"].includes(mode))return "WAITING_FOR_OWNER";
  const timers=x.timers.filter(t=>t[0]===r[8]);if(!r[8]||timers.length!==1)return "CHECKPOINT_MISSING";
  const t=timers[0],due=Date.parse(t[6]||t[3]);if(!Number.isFinite(due))return "CHECKPOINT_INVALID";
  if(["PENDING","READY"].includes(t[5]))return now-due>graceMs?"CHECKPOINT_LATE":"CHECKPOINT_PRESENT";
  if(["POSTED","CLAIMED","PROCESSING"].includes(t[5])){const attempt=Date.parse(t[7])||due;return now-attempt>graceMs?"CHECKPOINT_NOT_RECONCILED":"CHECKPOINT_PROCESSING";}
  return "CHECKPOINT_INVALID";
}

function cwBenign(status){return ["QUIET_BEFORE_PLAN","INTENTIONAL_QUIET","PAUSE_SCOPE_ACTIVE","TRANSITION_GRACE","RESPONSE_GRACE","WAITING_FOR_OWNER","CHECKPOINT_PRESENT","CHECKPOINT_PROCESSING"].includes(status)}

function cwRepairKey(x,status){return (x.state&&x.state[1]===x.day?x.state[0]:x.day)+"|"+status}

function sbCwContext_(){
  const p=PropertiesService.getScriptProperties(),id=p.getProperty("SB_CW_SHEET_ID"),zone=p.getProperty("SB_CW_IANA_ZONE");
  if(!id||!zone)throw Error("Missing owner-specific spreadsheet or IANA timezone");
  return {p,ss:SpreadsheetApp.openById(id),zone};
}
function sbCwRows_(ss,name,cols,max){
  const sh=ss.getSheetByName(name);if(!sh)throw Error("Missing "+name);
  const n=sh.getLastRow();if(n>max)throw Error("Review bounded table growth: "+name);
  return n<2?[]:sh.getRange(2,1,n-1,cols).getDisplayValues();
}
function sbCwConfig_(ss){return cwParseControlRows(sbCwRows_(ss,"Continuity Control",2,50))}
function sbCwSnapshot_(ctx,date,cfg){
  const ss=ctx.ss,states=sbCwRows_(ss,"Continuity State",12,10000),bridge=sbCwRows_(ss,"Bridge",2,50);
  return {now:date.toISOString(),day:Utilities.formatDate(date,ctx.zone,"yyyy-MM-dd"),localTime:Utilities.formatDate(date,ctx.zone,"HH:mm"),state:states.length?states[states.length-1]:null,mirrorAt:(bridge.find(r=>r[0]==="last_check_utc")||[])[1],overrides:sbCwRows_(ss,"Operating State",10,10000),tasks:sbCwRows_(ss,"Tasks",7,1000),timers:sbCwRows_(ss,"Engine Timers",10,10000),graceMs:cfg.graceMs};
}
function sbCwId_(x,status){
  const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,cwRepairKey(x,status),Utilities.Charset.UTF_8).map(n=>("0"+((n+256)%256).toString(16)).slice(-2)).join("").slice(0,16);
  return "TMR-CW-"+x.day.replace(/-/g,"")+"-"+digest;
}
function sbCwHealth_(ctx,now,status,generation,repair,request){
  ctx.ss.getSheetByName("Continuity Health").getRange(2,1,1,6).setNumberFormat("@").setValues([[now,status,generation||"",repair||"","Silent technical scan; never a user alert",request||""]]);
}
function tickSecondBrainContinuity(){
  const ctx=sbCwContext_();if(ctx.p.getProperty("SB_CW_INSTALL_MODE")!=="ARMED")return;
  const lock=LockService.getScriptLock();if(!lock.tryLock(1000))return;
  try{
    const now=new Date(),cfg=sbCwConfig_(ctx.ss),prev=ctx.ss.getSheetByName("Continuity Health").getRange(2,1,1,6).getDisplayValues()[0],decision=cwShouldScan(cfg,prev,now.toISOString());
    if(decision==="CONTROL_INVALID"||decision==="CONTROL_OFF"){if(prev[1]!==decision)sbCwHealth_(ctx,now.toISOString(),decision,"","",prev[5]);return;}
    if(decision==="WAIT_INTERVAL")return;
    const x=sbCwSnapshot_(ctx,now,cfg),status=cwClassify(x);
    if(JSON.stringify(sbCwConfig_(ctx.ss))!==JSON.stringify(cfg))return;
    let repair="";
    if(!cwBenign(status)){
      repair=sbCwId_(x,status);
      if(!x.timers.some(t=>t[0]===repair)){
        // Append without targeting an existing row. Shared script lock protects
        // this project; deterministic request ID protects all retry paths.
        ctx.ss.getSheetByName("Engine Timers").appendRow([repair,"AT",x.now,new Date(now.getTime()+90000).toISOString(),"Silent continuity defect "+status+"; read current state and repair safely. No user alert.","PENDING","","","",""]);
        SpreadsheetApp.flush();
      }
    }
    sbCwHealth_(ctx,x.now,status,x.state?x.state[2]:"",repair,cfg.request);
  }finally{lock.releaseLock();}
}
// Owner-approved setup only: run portable tests in isolation, initialize verified
// sheet schema, source-of-truth current state, code scope, approved engine route.
// Read-only preflight before any activation, reject defects.
function verifySecondBrainContinuity(){
  const ctx=sbCwContext_(),cfg=sbCwConfig_(ctx.ss);
  const status=cfg?cwClassify(sbCwSnapshot_(ctx,new Date(),cfg)):"CONTROL_INVALID";
  console.log(JSON.stringify({master:ctx.p.getProperty("SB_CW_INSTALL_MODE")||"OFF",control:cfg,status,triggerCount:ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==="tickSecondBrainContinuity").length}));
}
function enableSecondBrainContinuity(){
  const ctx=sbCwContext_(),cfg=sbCwConfig_(ctx.ss);
  if(!cfg||cfg.mode!=="ARMED")throw Error("Explicit ARMED control required");
  const x=sbCwSnapshot_(ctx,new Date(),cfg),status=cwClassify(x);
  if(!x.state||x.state[1]!==x.day||!cwBenign(status))throw Error("Repair current state before arming: "+status);
  const t=ScriptApp.getProjectTriggers().filter(v=>v.getHandlerFunction()==="tickSecondBrainContinuity");
  if(t.length>1)throw Error("Duplicate watchdog triggers; stop");
  if(!t.length)ScriptApp.newTrigger("tickSecondBrainContinuity").timeBased().everyMinutes(5).create();
  ctx.p.setProperty("SB_CW_INSTALL_MODE","ARMED");
}
function disableSecondBrainContinuity(){
  PropertiesService.getScriptProperties().setProperty("SB_CW_INSTALL_MODE","OFF");
  ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==="tickSecondBrainContinuity").forEach(t=>ScriptApp.deleteTrigger(t));
}
// For routine API OFF/ARMED, set only the private Continuity Control mode.
