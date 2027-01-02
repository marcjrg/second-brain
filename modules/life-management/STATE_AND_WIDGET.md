# Stateful daily operation and calibrated task widget
**Introduced in Second Brain 1.5.0.** Reusable implementation contract for reactive and event-driven installations. This is not a deployed service or authorization to activate a component. The accompanying [pure reference functions](reference/state-policy.mjs) and [tests](reference/state-policy.test.mjs) do not access user data or send notifications. Adapt provider-specific code in the owner's environment, obtain individual opt-ins, and test before activation.

## 1. Separate state from historical narrative

Never treat yesterday's availability, an old return button, or an archived assistant summary as authority for today's operations. Keep four distinct layers:

| Layer | Lifecycle |
|---|---|
| Durable goals, obligations, appointments, evidence, reliability history | Persist until actually resolved, revised, withdrawn or explicitly rescheduled |
| Daily session | Local date, actual readiness, draft plan, current panel generation and active work; reset at date boundary unless a real approved cross-date commitment exists |
| Availability override | Explicit scope, effective UTC, expiry UTC, owner source and exact revoke ID; default same-day expiry |
| Silent maintenance | Independent of scoped pause: receipts, health, archive, daily cleanup, schedule and plan preparation |

Use a private append-only Operating State table; the following fields are suggested, not a breaking change to the core private workspace schema:

```
event_id,event_type,local_date,scope,effective_utc,expires_utc,target_id,source_ref,recorded_utc,detail
```

DAY_OPEN (one per local day), READINESS_CONFIRMED (actual evidence only), PAUSE_SET (exact scope), PAUSE_END (target the original override), ROLLOVER_VERIFIED (actual successful cleanup only). Active work, approvals, timers, notification receipts, and completion evidence retain their own ledgers and exact IDs. Date-scoped pauses (errand, stop chores today, family-day availability) expire next local midnight unless the owner explicitly chooses a later date/time or indefinitely. A pause of household work need not pause wake readiness, unrelated routines, or silent maintenance; a pause of all user-facing prompts still permits authorized silent maintenance. A global explicit stop/disable instruction is distinct and must be honored. Do not guess actual physical return, location, task completion or availability from date expiry. If scope or genuinely ongoing availability is unknown, one neutral clarification when permitted, not an indefinite assumed pause or automatic work assignment.

For the date boundary use the owner's IANA timezone and DST-safe calculation, not a fixed UTC offset; [reference implementation](reference/state-policy.mjs). Source and effective timestamp are actual; recorded time is not backdated. Store private state; no owner-specific content, credentials, identifiers or endpoints in public files.

## 2. Unconditional daily maintenance and self-repair

At the owner's approved silent early daily preparation time (e.g. 04:00 local, configurable), process the following even during a scoped pause or holiday. On the first real wake of a new day if the routine was missed, or any later wake with stale controls or incomplete rollover, reconcile safely before other actions. Do not add duplicate timers or claim an unverified cleanup.

1. Record/deduplicate the authenticated event. Read current date/time, Operating State, live task mirror, unique request receipts, archive, timers/outbox, approved obligations, today's calendar and latest owner directions.
2. Expire prior-day temporary overrides, preserve explicit current-day/multi-day protected scopes; do not wait for yesterday's return status. Close stale daily episodes without scoring or replaying old alerts. Actual current-day readiness starts unknown until confirmed.
3. Archive checked-off prior-day managed controls using exact completion ID/time. Expire **all** old temporary managed controls (including return/FYI, wake, break, obsolete status and unselected options) with a unique archive key and exact intended date. Verify archive before deleting exact ID. Preserve true obligations and future-dated controls; leave ambiguous, manual or nonmanaged tasks untouched for review.
4. Cancel only exact stale unclaimed pending/ready alerts/timers for that obsolete day/generation. Preserve claimed/posted records, independent routines, explicitly agreed cross-date constraints and all audit history. A late signal can be recorded but must not recreate stale UI or send a past-day alert.
5. Reconcile today's actual schedule and private draft; choose priorities independent of scoped pause, but don't start discretionary assignments or send paused prompts. Prepare today's readiness control if in scope, even when other work is paused. Keep a compact fresh panel; if genuinely unavailable, optional minimal fresh resume control or intentional quiet. Never recreate yesterday's button.
6. Verify actual current-day/future-only managed rows, title, archive/delete receipts, relevant timer state and draft; append ROLLOVER_VERIFIED. If partial, keep the failure visible privately and retry only safe missing steps on the next authorized wake. A one-time post-rollover inspection is useful during rollout, no user alarm. No recurring extra monitor merely to avoid fixing the underlying bug.

## 3. Momentum without endless polling

For each actual agreed active block hold exactly one next actionable status panel and one next useful checkpoint OR an explicit reason for quiet (break, pause, unavailable, finished, genuine dependency, protected time). On an adequate response, stop the old episode and immediately stage the next practical choices, verify the panel before user alerts, and don't wait for the next routine to make the UI useful. For unselected proposals do not invent work, penalty or progress timers. When awake/available and between agreed activities, offer next-action choices and use the approved bounded status cadence only as useful; don't treat all free time as an accountability block.

Optional adaptive trust is user-configured and applies only to actual agreed work. An illustrative pilot starts score 50; timely actual start/status/announced break +5, independently verified completion +10, confirmed missed response or explicitly acknowledged earlier unannounced break -10 once per lapse; no double-count, no deductions for technical ambiguity, changed constraints, illness or legitimate pause. Clamp 0–100. Example uniformly sample one interval then persist it: low 5–10 min, medium 10–20, high 20–35. Never re-randomize on duplicate handling; actual acceptance time anchors response grace, not timer scheduling. These numerical values are optional examples requiring independent owner opt-in, not a fixed global default. For a workday wake schedule honor user-selected final ring cutoff; schedule from actual accepted alerts, no compressed grace or late rings. User retains control.

### Keep choice menus comprehensive (1.6.1)

A current-work panel is not a closed task queue. Preserve a clear route to switch to a different approved responsibility, report the overall intended scope finished and offer appropriate evidence, or explicitly pause/end. Within the calibrated cap, prioritize those paths over redundant status choices. Use a compact generic switch when several alternate activities compete for space; when chosen, offer a fresh short menu or ask which responsibility, without treating the choice itself as a new work start. A directly relevant next activity can be a separate one-tap start. On active panels also preserve the actual current status, specific completion, blocked and reported break choices as applicable. Do not force a person to complete the first activity before shifting between approved responsibilities.

When an appliance or background dependency is running, preserve a distinct completion/status control and real ETA if provided, and offer next independent work choices; do not assume the cycle is complete, mandate waiting or require the person to repeat a completed preparatory step. During a timed break do not force work; retain only meaningful duration/extend, resume/switch, pause and time-sensitive status controls. At break return a broader menu should accommodate other responsibilities, all-done/proof and pause, not just the prior activity. The overall done/proof control records a completion report, then verifies evidence of the agreed scope and any genuine outstanding obligation; it is never automatic proof or permission to disclose private photos. Switch preserves unresolved genuine work; unselected menus are AWAITING_CHOICE, not active work. The exact actual task IDs and a verified current panel remain mandatory for continuity.

Acceptance examples: (1) machine running and next batch prepared → other work, completion status and pause remain selectable; (2) active block → generic switch, all done/proof and pause available within cap; (3) overall done selected with unfinished background load → record reported completion and clarify actual load rather than silently close; (4) proposed new activity → no active-work timer until actual start. These are behavioral acceptance scenarios, not new live integration tests or a schema change.

### Clarify a pause without withholding it (1.6.2)

On an actual pause request, honor the relevant scope immediately and make a brief reason/availability question available. A pause is not necessarily the end of the day. Offer context-appropriate self-contained choices such as starting a meal, taking a timed break, another obligation, needing to discuss the plan, feeling unwell if useful, done for today, or resuming; keep a time-sensitive machine status if relevant. Use calibrated cap and concise labels. A privacy-preserving free-form or no-detail choice is acceptable; never require personal disclosure or penalize silence. A meal starts only on actual report and uses nonpunitive meal follow-up; a timed break replaces the scoped pause with the configured timer from the actual break report; other obligations may warrant one neutral clarification of availability. An explicit end-of-day choice closes discretionary work but not durable obligations. An actual resume ends the exact matching pause and restores broader choices; an unselected proposal is not a new activity. Preserve initial scope and local expiry while awaiting clarification, no work reminders during a genuine pause, no presumed inactivity, no automatic extensions or cross-date carryover.

Acceptance scenarios: pause during an active chore offers meaningful reason routes while suppressing work alerts; selecting a meal never creates an inferred intake or high-priority meal alarm; selecting timed break uses the owner's configured default and actual report; no selection leaves a valid scoped pause; resumption requires actual confirmation. This is a documentation refinement; no new permissions, schema or live deployment.


### Validate relevance and dependencies before every task update (1.6.3)

Before processing any routine wake, status update, timer, or task-list mutation, first reconcile the latest authenticated owner report, exact current task/receipt, current scope, actual known states, dependencies and unresolved obligations. Then do a brief semantic review **before** creating, retaining, ordering or alerting on any proposed control. Repeat after real readback and on a repair or late event. This is an assistant responsibility, not a new question or checkbox for the owner.

- **Known vs unknown:** Do not ask for facts already reported, retrigger a timer or require a redundant checkoff to establish a known state. Do not turn unknown facts into facts merely because time passed, a button was visible, or another task was completed.
- **Actionability and dependencies:** What concrete next decision would each answer change? Is that action feasible now, or does a prerequisite/bottleneck block it? Expose the governing dependency and useful exceptions; defer dependent statuses and follow-ups until they can affect the next action.
- **Logical sequence:** Present an actual start before its outcomes; present a completion/transfer/unload choice only when plausible and relevant. A button is an option, not a claim that work has begun. Preserve meaningful switch, stop, pause/break and proof choices according to the owner's agreed workflow, but do not pad the list with premature or redundant controls. A direct message may be the appropriate exceptional-status route.
- **Wording:** Ask only one clear, current question where useful. Use a short, self-explanatory label that distinguishes a start, ongoing state, finish, blocker, optional choice, or timer request. Avoid explaining common steps the owner understands. Clarify a genuinely ambiguous consequential status once; never make them re-report information merely to satisfy the assistant's bookkeeping.
- **Timing and scope:** Respect existing pause/quiet periods, actual consent, and protected activities. If nothing actionable has changed, remain quiet or preserve an existing valid checkpoint. A technical repair or successful provider write is not evidence that the question is useful; a healthy watchdog does not replace judgment. Keep actual obligations and history even when their temporary controls are omitted. Do not score irrelevant or premature questions, nor infer avoidance from silence.

**Example — overlapping laundry:** If a washer typically takes less time than the dryer and both are running, the dryer is the transfer bottleneck. Track only the actual dryer start and the owner's configured dryer check. No separate washer-start/finished checkbox, status prompt or timer merely to fill the widget or confirm an expected subordinate state. When the dryer is reported finished, then offer the relevant unload/transfer or next-load choices and check actual washer readiness if it matters. If the dryer is empty and washer completion determines the next action, the washer becomes the bottleneck and a washer check may be appropriate (especially if explicitly requested). If the dryer reports cold or blocked, offer a relevant exception and safe next step; no assumption of dryness or automatic repeat. Do not infer another washer/dryer cycle from vague laundry movement; honor an explicitly requested independent timer. When current state is known, two useful options may be enough rather than filling the device cap.

## 4. Default break return and explicit extension

In an opted-in timed-work profile agree a default (recommended 10 min), duration choices (10/20/30 min are useful), and notification priority. On reported break, cancel active work check, record report time separately from actual onset (could be unknown). Create one provisional timer at report + default, **immediately**; offer choices, no selection is not indefinite break. Selected total duration replaces the provisional deadline on the same report anchor, unless owner specifies a different start/return. Preserve exact generation and cancel superseded unclaimed timer. No timer replay if old event later posts.

At the current deadline first verify actual status, active generation, receipt, availability and updated note-free resume/extend/pause/end panel. If still applicable and direct high break-end priority was approved, send ONE high-priority end-of-timer notification, with no ordinary precursor. Otherwise send agreed priority. Resume/pause/end/explicit extension means suppress. Don't score nonselection itself. A chosen extension starts one new timer from actual extension selection plus extra time or explicit return; a generic more-time reply uses the approved default then choices. No response is not an automatic extension. After accepted end alert, use actual accepted time plus full agreed response grace (e.g. five minutes), then only bounded status follow-up when still genuinely necessary, stop immediately on adequate answer/pause/changed availability. No stacked alert, arbitrary high, family contact or penalty from technical failure. User can explicitly pause indefinitely when desired; scope and expiration rules apply.

## 5. One-screen calibration in a single screenshot

On the owner's actual device, position the dedicated Tasks widget at intended size and font/display settings. Choose the correct account/list order. **One calibration fixture** tests all three limits together:
- List title = a repeated 80-character numbered ruler (include intended fixed display prefix in test and count it). First task label = repeated 80-character ruler.
- Add rows labeled Test row 2, Test row 3, ... enough to overflow actual widget (e.g. 12–16, temporary only); no task descriptions/notes, no real commitment or notifications; use same intended due-date display settings. Take one screenshot of the actual phone widget without scrolling. Count fully readable title characters, first task label characters before truncation, complete selectable rows and any clipped bottom/date line. If width-dependent, test representative words or choose conservative margins. Do not copy another owner's screen measurements; ensure each user's device is calibrated. [Fixture helper](reference/state-policy.mjs).
- Save only measured limits and settings in the private workspace; do not publish personal screenshot. Prefer shorter titles (~2–4 words) and labels, normally 4–6 rows or fewer, never exceed calibrated cap. Use actual question in title when supported; fallback one concise FYI first row only if not verified. An FYI acknowledgement is not a task outcome.
- Clean exact temporary test rows after verified archive if checked; restore normal list title, preserve real controls. One separate harmless checkoff, if needed during setup, validates title rename + note-free routing end to end. No artificial commitment, score or live alert.

## 6. Typed bridge/API upgrade (no public endpoint needed)

Use exact owner-selected dedicated list ID, private request queue and an authenticated worker. Extend existing Requests schema, **do not replace it**. `task_id` field for list operations holds the pinned list ID. Example rows use placeholder IDs and omit common PENDING/result/time columns:

| action | task_id | title | notes JSON / criteria |
|---|---|---|---|
| GET_LIST | pinned list ID | blank | read exact live list title + ID |
| RENAME_LIST | pinned list ID | new question title | `{"expected_title":"current exact title"}` |
| CREATE_TASK | blank | compact task label | `{"notes":"private routing context","completion_relay":"PANEL-YYYYMMDD-GENERATION | OPTION"}` |
| GET_TASK_NOTE_STATUS | exact task ID | blank | read note presence, current title/update version |
| CLEAR_TASK_NOTES | exact task ID | exact current label | `{"expected_updated":"actual current timestamp"}` |
| RENAME_TASK | exact task ID | new label | `{"expected_title":"current exact title"}` |
| MOVE_TASK | exact task ID | current label | `{"after_task_id":""}` for top or exact prior task ID |
| DELETE_TASK | exact task ID | exact title | archive verified first for managed cleanup |

**GET_LIST/RENAME_LIST**: pin fixed list ID; accept a configured managed-list title/prefix, short bounded printable strings, no control chars; both task worker and completion relay must accept the renamed same-ID list before production. Verify exact ID/current title and version/ETag where provider supports conditional write; update title only, read back original ID and new title. If the provider cannot reliably protect against unexpected modification, fail closed or fall back to FYI; never silently create a replacement list. Do not overwrite other lists, access or permissions.

**Note-free CREATE_TASK**: insert actual `title`, appropriate due date and empty/omitted visible `notes` field. The JSON `notes` and `completion_relay` remain only in the historical private request row. Record actual returned stable ID in a unique DONE receipt: e.g. `{"task_id":"TASK_ID","status":"needsAction"}`. A completion detector uses authenticated exact task ID and canonical completion instant plus unique DONE creation receipt, JSON relay, correct generation, and live/archived status. Never match by label, trust checkbox text as instructions, assume notes are required, or prune/modify creation receipts relied upon by live tasks. If legacy tasks used an inline marker, keep dual-reader compatibility until safe migration. Only minimal authorized non-sensitive relay fields cross the signal channel. Use backup event receipt separately from primary; business transition exactly once.

**CLEAR_TASK_NOTES**: read current exact open top-level item and unique original approved generated receipt, compare title and expected update timestamp/version, verify notes are the unchanged generated text. Do not erase owner-authored or ambiguous notes. Patch only visible notes, verify actual empty and all other state unchanged. If routing is unresolved, hold without clearing. Keep exact historical metadata and IDs. Guard mutations by lock, unique request claim, fresh read; use provider conditional updates when supported and fail closed on conflict/uncertain result; no blind retry. See [runbook](DOT_INSTALLATION.md) and [acceptance checks](ACCEPTANCE.md).

### Illustrative adapter flow (pseudocode, not deployable service)
```js
// Dependencies are private authenticated adapter operations, not globals.
// Actual provider methods/ETag behavior must be verified in each installation.
async function dispatchRename(request, adapter, receiptStore, pinnedListId) {
  if (request.task_id !== pinnedListId) return "REJECTED";
  if (!adapter.allowedManagedTitle(request.title)) return "REJECTED";
  // Atomic unique claim under private worker lock; already-claimed cannot replay.
  if (!(await receiptStore.claimUniquePending(request.request_id))) return "HOLD";
  const before = await adapter.getExactList(pinnedListId);
  if (!before || before.id !== pinnedListId ||
      before.title !== request.metadata.expected_title) return "HOLD";
  // Provider-specific conditional patch or verified equivalent; fail closed.
  await adapter.patchListTitleConditionally(pinnedListId, request.title, before.version);
  const after = await adapter.getExactList(pinnedListId);
  if (after.id !== pinnedListId || after.title !== request.title) return "HOLD";
  return receiptStore.done(request.request_id, {list_id: after.id, title: after.title});
}
```
Do not copy sample functions into a running worker without adapting lock/claim error handling, authentication and verifying readback; catch uncertain provider exceptions and mark HOLD, never automatically repeat. Test disarmed synthetic updates then actual single screenshot and harmless checkoff in owner's own account.

## 7. Upgrade existing installation

1. Read current [manifest](../../updates/MANIFEST.json), [release notes](../../updates/RELEASES.md), existing private preferences, actual tool availability and pinned list state. Obtain approval only for new scopes/changes; preserve private schema 1.0 and all current preferences. No account or credential transfer.
2. Back up relevant private worker/source and record current live IDs, title, existing routing format and rollback plan. Add private Operating State table; migrate only explicitly evidenced current overrides; expire stale date-scoped ones. Honor real indefinite/multi-day pauses.
3. Implement/review the date gate and timer/notification logic in both primary and backup handlers. Keep one concise versioned rule source, not successive contradictory narrative prompts. Preserve authenticated owner approvals and current safety boundaries. Test in disarmed mode.
4. Upgrade worker and relay together; validate GET_LIST, title-only rename, note-free CREATE_TASK, exact private relay, guarded clear and fallback using synthetic tasks; calibrate actual widget. Verify original list ID and live state. If any readback/signal fails, retain old behavior/FYI, hold destructive writes and repair.
5. Run [reference tests](reference/state-policy.test.mjs) (standalone Node.js or equivalent ES module runtime) and [acceptance](ACCEPTANCE.md), including actual early daily rollover through a local date change. Dry models passed 28 reference checks in development; production deployments are independently validated. No promise of end-to-end future timing from a dry check.
6. Record installed feature/version and test results privately after owner-approved update. Rollback presentation using guarded rename to old title and FYI if needed; keep private mapping and history so existing note-free tasks remain routable. Do not revert relay until title/mapping compatibility safe. Disarm live sends and preserve durable records on failures.

## 8. Keep the public release useful

Public releases contain reusable policy, schemas, reference code, setup/migration steps, tests, known limitations and versioned change log. Private deployments contain actual accounts, keys, URLs/IDs, live states, owner preferences, receipts and screenshots. Share release link/version with peer assistants rather than private state or copied credentials; each owner independently approves upgrades and calibration. Do not claim a peer adopted the release solely because they received it.


## 1.6.0 extension

The [silent continuity watchdog](CONTINUITY_WATCHDOG.md) makes these invariants inspectable at runtime through additive private state, health and typed API control records. Install separately with owner approval and real checks; no user alerts from a watchdog fault. Before a current return deadline, explicit *additional* minutes extend from that deadline; after end, from actual extension selection or explicit requested time. This avoids shortening an ongoing break.
