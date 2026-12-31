# Silent continuity watchdog (Second Brain 1.6.0)

An optional extension for proactive assistants: detect when the system has left the person without a useful next action or omitted a checkpoint, then silently wake the assistant to reconcile. It is **not** a new user alert, work commitment, activity sensor, or escalation. An ordinary conversational installation uses the same invariants manually when it next receives an actual message. Opt into a background watcher only if the existing authenticated engine, owner-private Sheets access and task-state integration are verified. No new permissions or external communications are implied.

## Invariants and live state

Use the [state and widget contract](STATE_AND_WIDGET.md) for separation of actual daily state, durable commitments, scoped availability and silent maintenance. On every material transition, write exact current-day continuity state, not historical narrative:
- an actual agreed active work block has a verified current panel and **one next useful checkpoint**;
- an accepted status alert has a verified panel and actual next approved response-grace timer;
- a timed break has a valid agreed/provisional end timer only;
- a menu awaiting an owner's next choice needs no active work timer, and is not a failure to respond;
- a deliberate pause, end, genuine unavailability or free time has an explicit scoped quiet reason;
- pending panel updates have a bounded grace, never left endlessly pending.

Private additive `Continuity State` (append-only) fields:
```
state_id,local_date,generation,mode,scope,committed_utc,grace_until_utc,expected_open_ids_json,checkpoint_id,reason,source_ref,expires_utc
```
Modes: PANEL_EXPECTED, ACTIVE, AWAITING_RESPONSE, BREAK_TIMED, AWAITING_CHOICE, WAKE_READY, QUIET. Date and expiry use the owner's IANA timezone; UTC instant fields and current day text. On a real transition append unique PANEL_EXPECTED with bounded grace (e.g. up to 3–4 minutes) before staging. Then append a fresh verified row (do not mutate prior state) with actual exact task IDs array, current question/panel verified, source of actual user/producer event, and exact next timer if mode requires it. Verify readback. A quiet row may have no open task IDs or timer; require a real reason and scope. Do not infer actual availability, a work commitment or physical location. Keep the latest generation ahead of past snapshots; if the backend is uncertain, leave bounded partial state and reconcile rather than invent write success. For an agreed background machine cycle obtain actual suitable ETA/status; don't assume completion or start another responsibility automatically.

`Continuity Health` is worker-owned current output:
```
checked_utc,status,generation,repair_timer_id,detail,processed_check_request_id
```
Read-only inspection every five minutes by default, or slower configured cadence. Validate exact current-day scope, expected live managed row IDs, fresh mirror, cap, checkpoint status and current time; honor explicit scoped pauses and recent completion/timer-processing grace. Detect missing day state after daily preparation grace, missing/unverified/extra/over-cap/stale prior-day rows, stale task mirror, unprocessed actual completion, missing/invalid/late/unreconciled checkpoint, or expired current state once applicable. Never delete or infer completion from detection. Actual user response, paused work, awaiting choice, valid checkpoint or recent transition: healthy/intentional quiet. Secure owner-specific mirror and private ledger, no public IDs or live records.

## Routine API-only operations

The private `Continuity Control` tab is an additive typed control surface accessible through the owner's authorized Sheets API/connector, not a public endpoint. Fields are exact:
| setting | allowed value |
|---|---|
| mode | ARMED or OFF |
| scan_interval_minutes | 5, 10, 15, ... 60 (minimum actual base trigger 5 min) |
| repair_grace_seconds | integer 120–900, default 240 |
| check_request_id | blank or unique 1–64 ASCII letters/digits/underscore/hyphen |
| schema_version | 1 |

Validate exactly five unique keys; unknown/missing/malformed state fails closed. Use exact current read and authorized literal cell updates, verify readback; never put commands, secrets or arbitrary code in the request field. OFF skips all panel/timer inspection and user alerts; only the minimal loader reads control and updates health when mode changes, so it can be enabled later through API. Actual global disable can remove the exact trigger/master switch too. ARMED resumes authorized maintenance only, not a user accountability session. Slow cadence is allowed; physical trigger stays five-minute intervals. A fresh check_request_id forces one additional silent scan at the next loader execution, even if slow cadence would wait; compare health's processed_check_request_id with requested ID for actual acknowledgment. Do not repeatedly reset the same pending request or claim check simply from API write. Inspect direct health (no browser), exact state and repair timer using existing private Sheets connector. No direct user notifications, no duplicate timer stack. Only editing source, initial installation/provider authorization or full trigger removal requires admin access; day-to-day operation does not.

## Internal repair wake and failure handling

Stable defect key = current unique state ID (or actual day if missing state) + defect. Hash it into unique internal timer ID e.g. TMR-CW-YYYYMMDD-shortHash. Use existing approved worker script lock, append a single exact pending AT timer due a short time in future to existing Engine Timers (never write a potentially occupied row) and verify provider receipt. No direct HTTP sender or credential duplication. Reread control before enqueuing and refuse an already existing exact ID in any state including claimed/posted/uncertain/invalid/cancelled. No blind retry, no repeated repair from unchanged state. If the defect becomes genuinely resolved then reappears as a new state, new unique generation permits meaningful repair. If OFF, cancel only prior unclaimed watchdog repair timers when shutting down; stale claimed/posted wake can be recorded but no repair under OFF. Actual user-authorized other timers unchanged.

On actual authenticated engine wake (TMR-CW prefix alone does not authorize action), confirm matching unique expected/posted timer row, actual message metadata, current control ARMED and fresh continuity state/mirror/private routing/receipts/calendar/relevant owner context. If already resolved, record actual receipt quietly. Else reconcile safe missing route, current panel/next timer, or known day rollover. If a real user response is in completed mirror, use exact current task/receipt/archive and handle once. Never replay an uncertain write, revive an old task or treat a software gap as human nonresponse; no score, device alert or family contact merely from watchdog. If legitimately a current user-facing status question is due under existing rules, use existing verified authorization and actual timing, not the technical event itself. Persist fresh final state; notify user only on material unresolved blockers, not healthy scans. Respect full stop; prefer disabling master/own trigger as appropriate, do not affect other routines. A one-time synthetic engine transport check can verify actual private wake without manipulating user tasks or generating device notifications. Existing engine transport monitor remains independent; neither one guarantees always-on cloud availability.

## Portable setup and verification

- [Pure policy reference](reference/continuity-policy.mjs), [36 isolated reference checks](reference/continuity-policy.test.mjs).
- [Apps Script reference adapter](reference/continuity-watchdog.gs) contains the same pure classifier and generic owner-scoped adapter, no personal IDs, credentials, external sending, or automatically installed trigger. For actual Apps Script setup, set script properties SB_CW_SHEET_ID and SB_CW_IANA_ZONE under the owner's existing authorized project; create exact private tabs, pin existing engine list/mirror and verify data. Run pure tests first; read-only preflight; owner-approved enable only when today's state verified and control ARMED. Verify actual single five-minute trigger, health result, one API nonce via scheduled worker, and optional synthetic transport wake. Do not enable a duplicate watchdog or parallel notification system. Capture separate evidence for mock checks, installed trigger, actual recurring inspection, and eventual observed real repair. Use the exact rollback function to remove only its trigger/master flag if needed; private histories remain. Guarded API OFF is normal pause and can be reenabled without browser.
- The actual development deployment passed 24 isolated Apps Script mock checks, installed one five-minute trigger, performed a healthy manual live scan, consumed an API check nonce on a natural tick while respecting a genuine transition, and verified synthetic internal wake delivery. Public portable policy passed 36 reference checks. These are development results, not proof that a different owner's system or a real fault repair has been tested. Keep sender/receiver and scope verification independent in each installation. Core private schema 1.0 remains compatible; no settings are overwritten automatically.
- Avoid additional user pings just because the assistant wants accountability. Reliability is the assistant's obligation too. Review outcomes periodically: how often a technical repair was necessary, time to resolve, actual delivery delays, recurring blockers and whether a next-action menu was useful. Use this feedback to reduce friction, not intensify surveillance.

Current break semantics: when owner selects an explicit **additional** X minutes before an existing break deadline, extend from that deadline (never shorten the agreed break); after deadline use actual extension selection timestamp plus X, unless the owner specifies a different return time. Continue to use a provisional configured default when no total duration is selected. Resumption, pause or renewed explicit extension cancels superseded unclaimed timer; direct high break-end alert only if owner opted in and current state verified.
