# Life Management acceptance tests

Mark each PASS / FAIL / NOT TESTED with date, actual evidence and account/environment scope. Never infer live functionality from documentation alone.

1. Standard chat: user can plan a day, make a real approved commitment, distinguish proposals from obligations, revisit state and recover a blocked task without a Dot or unsupported wake promises.
2. Proactive profile: verify exact assistant/identity, supported scheduled or event-triggered wakes, available connectors, and private user channel.
3. Public/private: confirm private workspace and all state/credentials scoped to the user's own services; no personal content enters the public repo.
4. Calendar test: bounded list/availability, agreed temporary event create/update/cancel, recurring start/timezone correct; no accidental invites.
5. Dedicated Tasks list: list/create/rename/edit/reorder/delete exact synthetic items; verify widget order and title fit. Confirm start vs. complete vs. pause.
6. Shared worker: unique request IDs, guarded writes, invalid item scope rejected, transaction results and actual readback. Verify no duplicate item or write on retry.
7. One independent timer and one task checkoff: record expected, attempted, provider accepted, actual assistant wake and receipt timestamps; distinguish delivered event from assistant run. Validate with user-selected test time; no arbitrary time cutoff.
8. Several separate signals: confirm actual receipt per ID, test duplicate and close-together events; accepted messages alone do not prove wakes; measure rather than guess caps.
9. Timer cancellation and reschedule: no obsolete prompt; check current state if already claimed/post occurred.
10. Panel mutation: question shown first and relevant response options present before any alert; simulated failed mutation must suppress alert and personal escalation.
11. Outbox: approved test ordinary and high sound/priority, no duplicate send, verify acceptance, expiry and cancellation; acceptance does not mean user read.
12. Pause/extend/end: no alert while agreed break, check after end only as opted in; stop escalation on actual response or availability change. No contact to third parties.
13. Delay/missed wake: audit expected vs. actual, log failure and safe fallback; do not replay consequential operations.
14. Planning review: daily/weekly markers, user-chosen cadence, holidays and actual availability; carry unfinished real commitments and expire clutter without claiming finished.
15. Cross-project continuity: verified project state retrieved by appropriate module, ownership and revisions preserved; no spontaneous launch or publication.
16. Recovery: replace conversation and resume from fresh authorized state, not hidden or guessed memory; reread the latest instructions; stop if access revoked.
17. Optional health/finance/journal integrations: independently test minimal read/write scope as authorized, no sensitive info in public repo or relay.
18. User can revoke/pause the pilot, disable triggers and notifications, inspect records and continue manually. Verify done states and close all synthetic test artifacts.

Activate only tested features with explicit standing permission; keep manual alternatives for unavailable connectors. Record timing as measured rather than promising instant delivery.

19. Staged onboarding: verify chosen setup reminder created only after opt-in, no advanced services required, next date/time and stop condition visible. If unavailable, manual fallback remains useful. On setup completion, verify stop or explicit conversion, no duplicate recurring review.
20. Verify the complete [runbook](DOT_INSTALLATION.md) only for chosen stages; distinguish conceptual/public documentation, generated code, manually configured setup, and live end-to-end results. Do not label private production source or exact deployment verified when not inspected.


## 1.5.0 state and widget regression checks (additional)

21. One calibration screenshot: title ruler, first row ruler, numbered later rows overflowing; determine actual title capacity, task-label capacity, full visible rows, date clipping; remove exact inert test items. Do not copy another user's measurements.
22. Verify GET_LIST / guarded RENAME_LIST pinned ID and new title; reject foreign ID/stale title; confirm actual widget display and both worker/relay remain operative. Fallback FYI if unavailable.
23. Create one note-free synthetic control with unique durable DONE private relay; actual checkoff routes correct ID/time+generation under renamed list. Verify backup dedup if available; no visible description. Clear only known generated notes; ambiguous/user-authored notes preserved. No score/alert from test.
24. Prior-day errand with no return checkoff expires next local midnight; prior-day return/FYI/wake/break/unused rows archived then removed, regardless of pause. Explicit multi-day or indefinite pause remains scoped, global stop honored; authorized silent early daily planning executes regardless of scoped pause. Real future and durable obligations retained; current readiness never inherited. Late old signal recorded without restarting.
25. Missing rollover marker repairs on later legitimate wake; verify repeat/idempotence, actual calendar/plan, archiving before deletion and no stale unclaimed alerts. Test real local date boundary and DST equivalents. Dry tests do not prove live rollover.
26. Unselected reported break immediately gets configured provisional 10-min/default timer; explicit duration replaces same-anchor default; exact end updates panel before agreed direct high (if opted in), resume/pause suppresses, explicit extension yields one new timer. No duplicate/retroactive alerts; full approved grace after acceptance. Explicitly acknowledged unannounced break and missed response count at most one lapse when optional score enabled.
27. Actual agreed work always has verified current next-state choices and one next check or explicit intentional quiet. New room/activity is not started by unselected button. Timing/transport failures do not imply personal nonresponse. Validate after completion and switching.
28. Run pure [reference regression suite](reference/state-policy.test.mjs) (28 checks); production deployment still requires actual owner-specific disarmed test plus live receipts. See [state and widget](STATE_AND_WIDGET.md) for migration and rollback.


## 1.6.0 continuity watchdog checks (optional)

29. Record verified current panel IDs, local day, mode/scope, generation and actual next checkpoint or intentional quiet reason. A pending panel has bounded grace. In a dry fixture test missing panel, extra/stale controls, no timer, late timer, recent actual completion, pause, quiet, awaiting choice, expired state and missed daily state. No automatic user alert or score.
30. Verify one approved five-minute loader trigger and healthy inspection with no repair timer or device notification. Deterministic one defect->one internal pending timer; an unchanged/posted/uncertain exact ID cannot requeue. Control OFF suppresses inspection/repair; malformed control fails closed; global stop disables watcher. No destructive repair from worker itself.
31. API verify exact mode, cadence, grace and unique check nonce; read actual worker health receipt and matching processed nonce on actual scheduled execution. After test restore intended mode/cadence. Browser required only initial install/source change/provider access or full trigger removal, not normal daily control.
32. In synthetic test, confirm actual authenticated internal engine wake and quiet reconciliation. Actual defect repair must be separately observed; do not deliberately break real user task panel to test. Run portable 36-check [reference suite](reference/continuity-policy.test.mjs) and independently smoke-test adapted Apps Script only with owner approval. See [watchdog](CONTINUITY_WATCHDOG.md).


## 1.6.3 semantic task relevance review

33. Both machines running, washer shorter than dryer, wash load already reported: panel contains dryer completion/relevant fault and other genuinely independent actions only. One dryer check; no washer-start/finished control or timer. Do not infer washer finish. After dryer actual finish, expose transfer/washer readiness if needed.
34. Dryer empty, washer running, owner requests a washer check: allow that explicit one-shot check; do not create a dryer check until an actual new dryer start. Adverse dryer condition makes a specific relevant exception, not an excuse for a second needless timer.
35. Owner reports a known fact and a new constraint: remove redundant questions, preserve actual durable obligations, use clear labels and do not force duplicate confirmation. Test uncertain or corrected earlier status; latest authenticated correction takes precedence without penalty.
36. Before any wake or mutation, examine each proposed control: is its prerequisite satisfied, would the answer change a feasible next step, is the question already answered, does the wording distinguish report vs completion, and is the prompt within agreed scope? If none is relevant, preserve intentional quiet. Keep necessary independent switch/pause/stop pathways without flooding the widget; no irrelevant alert or score.
37. Repeat with provider readback, delayed checkoff and watchdog repair. Verify live and intended panel agree, no stale dependent task, no assumed completion and no duplicate timer. This is a behavioral review checklist, not additional executable test coverage or automatic provider deployment.
