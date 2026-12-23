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
