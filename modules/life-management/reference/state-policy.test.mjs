import { localDate, nextLocalMidnight, pauseIsActive, classifyControl, isStaleSignal, breakDeadline, resolveRelay, calibrationFixture, nextCheckpoint, breakEndDecision } from "./state-policy.mjs";
const tests=[
  ["winter midnight", ()=>nextLocalMidnight("2027-01-01T00:00:00Z","America/Chicago")==="2027-01-01T06:00:00.000Z"],
  ["spring DST midnight", ()=>nextLocalMidnight("2027-03-14T18:00:00Z","America/Chicago")==="2027-03-15T05:00:00.000Z"],
  ["fall DST midnight", ()=>nextLocalMidnight("2027-11-07T12:00:00Z","America/Chicago")==="2027-11-08T06:00:00.000Z"],
  ["dated pause expires", ()=>!pauseIsActive({id:"P1",scope:"HOUSEHOLD",sourceRef:"owner",effectiveUtc:"2027-01-01T00:00:00Z",expiresUtc:"2027-01-01T06:00:00Z"},"2027-01-01T06:00:00Z")],
  ["explicit later pause active", ()=>pauseIsActive({id:"P1",scope:"HOUSEHOLD",sourceRef:"owner",effectiveUtc:"2027-01-01T00:00:00Z",expiresUtc:"2027-01-02T06:00:00Z"},"2027-01-01T06:00:00Z")],
  ["missing expiry not indefinite", ()=>!pauseIsActive({id:"P1",scope:"HOUSEHOLD",sourceRef:"owner",effectiveUtc:"2027-01-01T00:00:00Z"},"2027-01-01T06:00:00Z")],
  ["indefinite explicit", ()=>pauseIsActive({id:"P1",scope:"HOUSEHOLD",sourceRef:"owner",effectiveUtc:"2027-01-01T00:00:00Z",explicitIndefinite:true},"2027-01-01T06:00:00Z")],
  ["exact revoke", ()=>!pauseIsActive({id:"P1",scope:"HOUSEHOLD",sourceRef:"owner",effectiveUtc:"2027-01-01T00:00:00Z",explicitIndefinite:true},"2027-01-01T06:00:00Z",["P1"])],
  ["old return expires", ()=>classifyControl({managed:true,temporary:true,localDate:"2026-12-31"},"2027-01-01")==="ARCHIVE_EXPIRED"],
  ["old completion archive", ()=>classifyControl({managed:true,temporary:true,localDate:"2026-12-31",status:"completed"},"2027-01-01")==="ARCHIVE_COMPLETION"],
  ["future choice preserved", ()=>classifyControl({managed:true,temporary:true,localDate:"2027-01-02"},"2027-01-01")==="PRESERVE"],
  ["real obligation preserved", ()=>classifyControl({managed:true,temporary:false,localDate:"2026-12-31"},"2027-01-01")==="PRESERVE_REVIEW"],
  ["unmapped control preserved", ()=>classifyControl({managed:false,temporary:true,localDate:"2026-12-31"},"2027-01-01")==="PRESERVE_REVIEW"],
  ["stale event", ()=>isStaleSignal("2026-12-31","2027-01-01")],
  ["explicit cross date", ()=>!isStaleSignal("2026-12-31","2027-01-01",true)],
  ["default 10-minute break", ()=>breakDeadline("2027-01-01T10:00:00Z")==="2027-01-01T10:10:00.000Z"],
  ["selected total duration", ()=>breakDeadline("2027-01-01T10:00:00Z",20)==="2027-01-01T10:20:00.000Z"],
  ["extension anchor", ()=>breakDeadline("2027-01-01T10:21:00Z",10)==="2027-01-01T10:31:00.000Z"],
  ["unique private mapping", ()=>resolveRelay("T1",[{action:"CREATE_TASK",state:"DONE",result:{task_id:"T1"},metadata:{completion_relay:"PANEL | YES"}}])==="PANEL | YES"],
  ["duplicate mapping rejected", ()=>resolveRelay("T1",Array(2).fill({action:"CREATE_TASK",state:"DONE",result:{task_id:"T1"},metadata:{completion_relay:"PANEL | YES"}}))===null],
  ["one screenshot fixture", ()=>calibrationFixture(16).title.length===80&&calibrationFixture(16).rows.length===16&&calibrationFixture(16).rows[15]==="Test row 16"],
  ["no active checkpoint for unselected", ()=>nextCheckpoint({activeAgreed:true,selected:false,verifiedPanel:true,existingCheckpointCount:0})==="OFFER_NEXT_ACTION"],
  ["missing active checkpoint repair", ()=>nextCheckpoint({activeAgreed:true,selected:true,verifiedPanel:true,existingCheckpointCount:0})==="SCHEDULE_CHECKPOINT"],
  ["explicit quiet pause", ()=>nextCheckpoint({paused:true,verifiedPanel:false})==="INTENTIONAL_QUIET"],
  ["unverified panel no alert", ()=>breakEndDecision({currentGeneration:2,signalGeneration:2,verifiedPanel:false})==="REPAIR_PANEL"],
  ["stale break suppressed", ()=>breakEndDecision({currentGeneration:2,signalGeneration:1,verifiedPanel:true})==="SUPPRESS"],
  ["direct high end", ()=>breakEndDecision({currentGeneration:2,signalGeneration:2,verifiedPanel:true})==="HIGH_ONCE"],
  ["resumed no break alert", ()=>breakEndDecision({currentGeneration:2,signalGeneration:2,resumed:true,verifiedPanel:true})==="SUPPRESS"]
];
for (const [name,test] of tests) { if (!test()) throw new Error("FAIL "+name); console.log("PASS "+name); }
console.log(tests.length+" tests passed");
