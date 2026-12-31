// Second Brain 1.5.0, pure reference policy; NOT a production integration.
// No I/O, secrets, external messages, mutation, permissions or scheduling.
export function localDate(instant,zone){const p=new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(instant));const g=t=>p.find(x=>x.type===t).value;return `${g("year")}-${g("month")}-${g("day")}`}

export function nextLocalMidnight(instant,zone){let lo=Date.parse(instant),hi=lo+36*3600000;if(!Number.isFinite(lo))throw Error("invalid instant");const day=localDate(lo,zone);if(localDate(hi,zone)<=day)throw Error("cannot find next day");while(hi-lo>1){const mid=lo+Math.floor((hi-lo)/2);if(localDate(mid,zone)>day)hi=mid;else lo=mid}return new Date(hi).toISOString()}

export function pauseIsActive(p,instant,endedIds=[]){const now=Date.parse(instant),start=Date.parse(p.effectiveUtc);if(!p.id||!p.scope||!p.sourceRef||!Number.isFinite(now)||!Number.isFinite(start)||start>now||endedIds.includes(p.id))return false;if(p.expiresUtc){const end=Date.parse(p.expiresUtc);return Number.isFinite(end)&&end>start&&now<end}return p.explicitIndefinite===true}

export function classifyControl(task,today){if(!task.managed||!task.temporary||!/^\d{4}-\d\d-\d\d$/.test(task.localDate||""))return "PRESERVE_REVIEW";if(task.localDate>=today)return "PRESERVE";return task.status==="completed"?"ARCHIVE_COMPLETION":"ARCHIVE_EXPIRED"}

export function isStaleSignal(eventDay,currentDay,explicitCrossDate=false){return eventDay!==currentDay&&!explicitCrossDate}

export function breakDeadline(anchorUtc,minutes=10){const start=Date.parse(anchorUtc);if(!Number.isFinite(start)||!Number.isInteger(minutes)||minutes<1||minutes>240)throw Error("invalid break time");return new Date(start+minutes*60000).toISOString()}

export function resolveRelay(taskId,requests){const matches=requests.filter(x=>x.action==="CREATE_TASK"&&x.state==="DONE"&&x.result?.task_id===taskId&&typeof x.metadata?.completion_relay==="string"&&x.metadata.completion_relay.trim());return matches.length===1?matches[0].metadata.completion_relay:null}

export function calibrationFixture(rows=16){if(!Number.isInteger(rows)||rows<2||rows>30)throw Error("invalid fixture count");const ruler="1234567890".repeat(8);return {title:ruler,rows:[ruler,...Array.from({length:rows-1},(_,i)=>`Test row ${i+2}`)]}}

export function nextCheckpoint({globalStop,paused,activeAgreed,selected,verifiedPanel,existingCheckpointCount}){if(globalStop||paused)return "INTENTIONAL_QUIET";if(!verifiedPanel)return "REPAIR_PANEL";if(!activeAgreed||!selected)return "OFFER_NEXT_ACTION";if(existingCheckpointCount===1)return "KEEP_CHECKPOINT";if(existingCheckpointCount===0)return "SCHEDULE_CHECKPOINT";return "RECONCILE_DUPLICATES"}

export function breakEndDecision({currentGeneration,signalGeneration,paused,resumed,ended,extended,verifiedPanel,alreadySent}){if(currentGeneration!==signalGeneration||paused||resumed||ended||extended||alreadySent)return "SUPPRESS";return verifiedPanel?"HIGH_ONCE":"REPAIR_PANEL"}
