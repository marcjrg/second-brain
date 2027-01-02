# Second Brain release channel

## Current: 1.6.3 — Task relevance and bottleneck review (2027-01-01)

- [State and widget guidance](../modules/life-management/STATE_AND_WIDGET.md#validate-relevance-and-dependencies-before-every-task-update-163) requires a semantic relevance check on every wake, task update, timer, and repair before mutation or notification. Ask only whether an unknown answer would change a feasible next action; honor dependencies, actual reported state, explicit timer requests, clear labels, pause/stop rights and meaningful exceptions. Avoid redundant or premature controls; never fill a widget simply because space exists.
- Overlapping laundry example: track the actual governing machine; when the dryer gates transfer, omit separate washer-start/finish polling, controls and timers unless an independent reason exists. Reassess when the bottleneck changes. Broader application: known facts, prerequisite sequencing, clear distinct state labels, scope and no meaningless prompts or score penalties.
- [Five behavioral acceptance scenarios](../modules/life-management/ACCEPTANCE.md#163-semantic-task-relevance-review); documentation-only compatible patch, no executable code/schema/permission changes or automatic provider deployment. Existing reference suites unchanged, not rerun as part of this documentation patch.

## Previous: 1.6.2 — Context-sensitive pause clarification (2026-12-31)

- [State and widget guidance](../modules/life-management/STATE_AND_WIDGET.md#clarify-a-pause-without-withholding-it-162) adds compact pause-reason choices for meals, timed breaks, external obligations, plan discussion, end-of-day and resumption. Honor scoped pause immediately; clarify availability without requiring private details or penalizing silence. Preserve actual machine status and durable obligations.
- Documentation-only behavioral refinement, no schema change, permission expansion or automatic live deployment.

## Previous: 1.6.1 — Comprehensive next-action choices (2026-12-31)

- [State and widget contract](../modules/life-management/STATE_AND_WIDGET.md#keep-choice-menus-comprehensive-161) clarifies that compact status panels must preserve switch, overall completion/proof, and pause/end options. A running appliance is an independent status, not a reason to restrict the owner to one activity. Proposed choices do not begin work; actual completion reports and evidence remain distinct.
- Documentation and behavioral acceptance scenarios only; no new code, required migration, schema change, provider permissions or automatic notification changes. Existing versions remain compatible.

## Previous: 1.6.0 — Silent continuity watchdog and API-only control (2026-12-31)

- Optional technical watchdog catches assistant-side gaps: missing daily state, unfinished panel transitions, missing/extra/stale task rows, stale mirror, unprocessed response, missing/late/unreconciled checkpoint. Each material transition records verified dated current panel and one next checkpoint or explicit intentional quiet/awaiting choice. Early daily maintenance remains independent of scoped pauses. Never penalize user or add reminders for software gaps.
- One five-minute best-effort silent loader (configurable slower cadence), deterministic repair ID and one internal authenticated engine timer per unchanged defect; healthy checks remain quiet. Repair only after actual fresh state/identity/receipt validation; no direct provider messaging or task mutations from the watchdog. Preserve user consent and global stop.
- Add typed private Continuity State, Control and Health tables. Ordinary operation uses authorized API: ARMED/OFF, cadence (5–60 minutes), grace (120–900 seconds), unique one-off check nonce with actual health receipt. No browser for routine controls; initial install/source updates are separate. No global automatic activation or required private schema change.
- [Watchdog implementation, API, rollback and acceptance guide](../modules/life-management/CONTINUITY_WATCHDOG.md), [portable Apps Script adapter](../modules/life-management/reference/continuity-watchdog.gs), [pure policy](../modules/life-management/reference/continuity-policy.mjs) and [36 reference tests](../modules/life-management/reference/continuity-policy.test.mjs). Public portable checks passed in Node; development deployment passed 24 actual Apps Script mock tests, verified single active trigger, healthy scan, scheduled API nonce receipt and actual synthetic internal wake. Separate owner-specific provider installation/test and genuine repair verification still required; no guarantee of live timing or continuous assistant process.
- Optional break extension clarification: an explicit additional duration before existing deadline adds to it, not shortens it; after deadline use actual selection time, unless owner specifies return. No duplicate, retroactive or punitive alerts.
- Core private schema 1.0 compatible; no personal records, credentials, scope or notification settings copied or enabled automatically.

## Previous: 1.5.0 — Stateful day management and calibrated widgets (2026-12-31)

- Separate durable responsibilities from current local-day session, availability scopes and silent maintenance, using an additive private Operating State ledger. Automatically expire date-specific pauses and all prior-day temporary controls absent explicitly approved cross-date scope. Keep real commitments/future tasks, honor global stop. Always perform approved early daily housekeeping under scoped pauses; reconcile a missed rollover on the next legitimate wake. Verify archive, deletion, current plan and state before closing.
- Keep each actual agreed active block equipped with a current status panel and next checkpoint or explicit reason for quiet. Immediately offer appropriate next action on progress/completion. Opt-in adaptive check intervals and score examples count confirmed lapses once, distinguish behavior from delivery failures, and respect independently configured availability and wake cutoffs.
- For an opted-in timed break, use the agreed provisional default (recommend 10 minutes) immediately; explicit duration replaces it; no selection is not an unlimited break. Record actual report rather than guessing onset, direct high-priority end alert only if selected, verify panel first, support explicit extensions, stop on resume/pause/changed state. Full grace from accepted alert; no replay or duplicate scoring.
- Add a one-screenshot phone widget calibration: numbered title ruler, first row ruler and numbered later rows. Measure actual title width, label width and usable visible row count for each device. Prefer verified list title as question and self-contained note-free task rows; retain a concise FYI fallback if needed.
- Typed GET_LIST/RENAME_LIST, note-free CREATE_TASK with private durable DONE mapping, guarded note status/clear, stable list ID, compare-before-write and readback; verify worker and relay together. Preserve legacy routing and user-authored notes; never blindly retry.
- [Implementation contract and upgrade checklist](../modules/life-management/STATE_AND_WIDGET.md) includes additive schema, adapter pseudocode, calibration steps, migration, rollback and privacy boundaries. [Pure reference code](../modules/life-management/reference/state-policy.mjs) and [28 dry regression checks](../modules/life-management/reference/state-policy.test.mjs) are portable, dependency-free and do not touch live systems. All checks passed during development; each actual owner deployment must separately verify the bridge, end-to-end checkoff and real daily rollover. See [acceptance](../modules/life-management/ACCEPTANCE.md).
- Compatible with private schema 1.0; additive integration records, no compulsory private migration, no automatic service activation, new access, external messaging or account/credential sharing. Existing users should preview adoption and preserve preferences and independent approvals.

## Previous: 1.4.11 — Assistant-owned operations (2026-12-23)

- Make minimal user effort a core principle: proactively discover and reuse tools, perform authorized setup and maintenance, automate routine data transfers and updates, and verify end-to-end receipts. Request only necessary user decisions or one-time approvals/device actions; resume and finish the work afterward.
- Apply the principle to first-use welcome, installation, integration checklist, background services and Life Management. Distinguish queued from applied and supported from unavailable, preserve consent and privacy, and never bypass platform safeguards. No private schema migration or service deployment implied.

## Previous: 1.4.10 — Integration selection checklist (2026-12-22)

- Present a selectable recommended integration bundle before setting up tools, with individually customizable choices. Actual multi-select controls where available, per-tool Include/Skip radio buttons otherwise. Explain dependencies; verify permissions and actual connection separately.


## Previous: 1.4.9 — Pre-wake preparation and focused setup (2026-12-22)

- Immediately after weekly review timing, offer quiet daily plan preparation; choose a reasonable time based on wake range and state it, no unnecessary timing question. Native scheduler capability must be verified.
- Fast-path basic questionnaire into workspace/tools; deeper personalization happens at review/pilot, not before integrations.
- Detailed Extreme Accountability pilot with event handling, panel-first checks, example response windows, optional break-end alerts and stop rules.


## Previous: 1.4.8 — Early weekly planning commitment (2026-12-22)

- Immediately after initiative choice, offer recurring weekly planning conversation with user-selected day/time, linking weekly actions to monthly, quarterly and annual objectives. Schedule via verified native task before optional backend when approved; fold setup progress into that meeting instead of duplicating reminders.
- Extreme Accountability requires a verified responsive backend for full operation; native scheduled tasks provide interim periodic reviews, not minute-level guaranteed wakes.


## Previous: 1.4.7 — Extreme Accountability name (2026-12-22)

- Rename the intensive initiative option to **Extreme Accountability** for clarity. Behavior and safeguards unchanged. Legacy selection remains readable.


## Previous: 1.4.6 — Optional Helicopter Mode (renamed Extreme Accountability) (2026-12-22)

- A fourth initiative option for intensive, event-driven accountability in explicitly agreed active periods. Respect pause, breaks, quiet hours and stop; validate actual capabilities and bound notifications; no 24/7 surveillance or quota workaround. Default remains balanced.


## Previous: 1.4.5 — Simpler communication onboarding (2026-12-22)

- Collaborative is the default for new installs. Remove the personality choice from onboarding; alternate communication styles remain available on request or in relevant Project Mode guidance. Existing selections are preserved.


## Previous: 1.4.4 — Welcome with immediate selectable choices (2026-12-22)

- The full first welcome ends in actual install/learn/not-now buttons on supported surfaces, with a text fallback where controls are unavailable. No setup until approved.


## Previous: 1.4.3 — Guided staged onboarding and Dot setup (2026-12-22)

- Short foundational and optional Life Management questionnaire, plus opt-in native installation reminder or weekly setup session immediately after personalization.
- Progressive setup stages from private GitHub and native scheduling to Calendar, Tasks, private Sheets bridge, Apps Script workers/timer ledger, verified Slack wakes and optional Pushover; detailed schemas, operations, verification and fallbacks.
- Explain current scheduler limits accurately for the actual account; no assumption of universal five-task limit or minute-level agent delivery, no quota workaround. No native or external task created by reading this guide.
- Private schema 1.0 remains compatible; configuration and live code still require individual authorization and validation.


## Previous: 1.4.2 — Shareable onboarding invitation (2026-12-22)

- Copyable invitation opens the welcome, presents install/learn/not-now options, and checks actual GitHub connector access on installation consent.
- Guide missing connection or manual fallbacks, verify private workspace identity, visibility and writes, resume cleanly without repeated connection requests.
- Outcome-led welcome retained with a friendly opening. No private migration or automatic services enabled.


## Previous: 1.4.1 — Outcome-led onboarding and project coordination (2026-12-22)

- First welcome emphasizes solving problems, managing projects, staying on track, and choosing quiet assistance or active follow-through; full stack remains explained.
- Project Mode and Life Management share a coordination loop: project registry, approved milestones/focus blocks, verified results, blockers, reviews, and recovery. No automatic execution or worker launch from a review.
- Compatible with private schema 1.0; no migration or live service deployment implied.


## Previous: 1.4.0 — Life Management as a core module (2026-12-22)

- New first-activation welcome and complete stack explanation centered on public/private GitHub, with separate standard-chat and Dot bootstrap guidance.
- Two tracks: regular conversational AI for planning and review; ChatGPT Dot or another verified proactive assistant for approved event-triggered workflows.
- New public Life Management operating, setup and acceptance guides; calendar, task widget, Google Apps Script, Slack, notification and receipt patterns; customizable daily/project review timing and accountability.
- Retired persistent Modes / Save / Actions launcher and UI-first lookup. Natural-language controls and !/? remain.
- Private schema 1.0 remains compatible. Existing personal records and installed preferences are never overwritten; old launcher bootstrap wording should be removed by the owner during an approved update. No connectors or background services activated by this release; live setup must be validated per installation. This release documents architecture, not a turnkey installed Apps Script service.


This is the **public, canonical update entry point**. Installations should link directly here and to [MANIFEST.json](MANIFEST.json). Check when a user requests "Second Brain updates", when running installation, or during an explicitly requested update check. Do not claim proactive notifications without a scheduled monitor or connected capability.

## Previous: 1.3.0 — Experimental executable Level 2 Codex watchdog (2026-10-27)
- Added [integrations/codex/runtime/](../integrations/codex/runtime/README.md): Python 3.11+ independent app-server supervisor, CLI, isolated worker scheduler, timeout interruption and atomic state ledger.
- Added same-host project locking and a maximum of **three** specialist workers managed by this controller. Default Codex launch disables nested agents; other Codex processes and remote hosts remain outside its scope.
- Implemented bounded failure response (two equivalent failures trigger cancellation), no-progress diagnostic checkpoints, approval denial, dependency-aware blocking, fail-closed restart policy and separately authorized acceptance verification.
- Published a disposable task-plan example and 15 mocked protocol, safety and regression tests; verified all nine source/package files against Git blob hashes on `main`.
- Linked runtime documentation and launch requirements from Second Brain's operating contract and Codex watchdog references.

**Status:** The executable runner is published and simulated tests pass. **Real Codex CLI/app-server smoke tests have not been performed** because the Codex binary was unavailable in the authoring environment. The runtime is opt-in and does not automatically start merely by selecting Project Mode, opening Codex, using Work or reading GitHub. Independent runtime watchdog is **NOT ACTIVE** until explicitly launched and verified for the task. No automated recovery generation, crash adoption or multi-host distributed lease is claimed.

**Compatibility:** Additive public feature, private schema 1.0 unchanged, no user-data migration or custom-instructions changes; separate Project Mode repository unchanged.

## Previous: 1.2.1 — Automatic Project Mode environment routing (2026-10-27)
- Published [Codex activation guidance](../integrations/codex/ACTIVATION.md) that activates the Codex-specific policy automatically when **Project Mode is invoked for coding in a verified Codex execution context**. No separate policy-on command is needed.
- Defined a safe fallback for Chat, Work and unknown execution contexts: retain normal Project Mode, relevant available tools and instruction-level anti-loop checkpoints. Codex repository files and connected GitHub access do **not** establish that the current conversation runs in Codex.
- Added activation requirements to Codex README, orchestration, `AGENTS.md` template, operating contract, public installer and acceptance tests.
- Linked the separately maintained public Project Mode entry point to this environment-routing policy, so standalone Project Mode activation also uses the same safe detection rules when retrieval is available.
- Kept **three specialist agents as a ceiling, not an automatic spawn target**, and preserved approval requirements and task-local recovery behavior.

**Capability boundary:** Not every ChatGPT conversation exposes reliable machine-readable UI mode identification. Loading public instructions does not launch Codex, install a controller, run agents, or establish true independent watchdog supervision. External runtime watchdog remains **NOT ACTIVE** unless a separately deployed controller is connected and verified.

**Compatibility:** Schema 1.0 unchanged; compatible public patch, no private migration and no custom-instructions bootstrap update required. Public Project Mode entry point also updated to reference the new activation policy; private workspace unchanged.

## Previous: 1.2.0 — Optional Codex agent orchestration strategy (2026-10-27)
- Added `integrations/codex/` with a three-specialist default ceiling, native Codex configuration example, task and dependency contracts, and reusable `AGENTS.md` clauses.
- Introduced a documented two-layer watchdog design: existing Project Mode instruction checkpoints plus an **independent runtime controller only when separately installed and tested**.
- Defined bounded recovery, task-local blocking with dependency-aware continuation, progress evidence, global cross-session worker leasing, and explicit human approval boundaries.
- Added Codex smoke-test and independent-controller acceptance gates; native per-session subagent settings **do not** enforce a cross-session ceiling.
- Linked the optional integration from the operating contract, README and installer without changing the standard Second Brain UI or normal chat behavior.

**Delivery status:** Public policy and project templates are published. No Codex runtime controller has been installed, deployed or verified through this release; independent runtime monitoring is **NOT ACTIVE** solely because Second Brain is installed. Implementation and live fault-injection verification are separate future steps.

**Compatibility:** Compatible with private configuration schema 1.0. No migration, private writes or new custom-instructions bootstrap required. Does not modify the separate Project Mode repository.

## Previous: 1.1.3 — UI-first hybrid startup (2026-10-20)
- Split startup behavior into a concise custom-instructions UI bootstrap and a detailed public interaction standard.
- On the first assistant turn of a configured chat, request one read of the public UI standard when authorized GitHub access is available. Do not repeat it for each ordinary question.
- Clarified that the first-response button comes from the bootstrap and does **not** depend on a successful GitHub read; the public read enriches the context-aware submenus.
- Updated the installation bootstrap and added acceptance tests for supported, missing, and failed repository access.

**Compatibility:** compatible with schema 1.0; no migration or private data writes. ChatGPT cannot guarantee that it will execute a GitHub request on every fresh-chat turn or provide a permanent native toolbar; any claimed startup read must be verified. The user must manually adopt the shortened custom-instructions bootstrap.

## Previous: 1.1.2 — Generic launcher and contextual submenus (2026-10-20)
- Specified an unchanging three-button Second Brain launcher: Modes, Save, Actions. No contextual replacement labels or suggested tasks in the collapsed control.
- Each button now routes to its own contextual menu in the next assistant response. Opening a submenu never directly changes modes, saves data, or executes actions.
- Defined submenu content for available modes, save candidates with preview/approval, and useful feasible next actions; added navigation-only button instruction examples.
- Aligned the installation bootstrap and extended the acceptance plan to test all three routes.

**Compatibility:** compatible patch for schema 1.0. No private migration; existing preferences and records remain untouched. Apply the latest bootstrap wording in custom instructions and verify UI behavior in a separate conversation. Native response-level UI remains best effort.

## Previous: 1.1.1 — Consistent compact-control startup (2026-10-20)
- Clarified that Always On begins with the first assistant reply using the available custom-instructions bootstrap; it does not depend on a preliminary GitHub read.
- Made the compact collapsed Second Brain response control the default for every reply, including short factual replies, when functional controls are supported and higher-priority requirements permit.
- Updated the installation bootstrap wording and added an explicit fresh-chat, first-response acceptance test.

**Compatibility:** compatible with private configuration schema 1.0. No migration or private-record changes required. The button remains a best-effort response-level control, not a guaranteed permanent native toolbar. Apply the revised bootstrap wording manually in ChatGPT custom instructions; verify behavior in a separate fresh chat.

## Previous: 1.1.0 — Personalized framework baseline (2026-10-20)
- Added guided onboarding and a five-question personalization protocol.
- Added reusable private workspace template and schema v1.0.
- Added direct private preferences-file URL to the custom-instructions bootstrap.
- Added settings and acceptance-test protocols.
- Added the release channel and non-destructive update procedure.

**Compatibility:** configuration schema 1.0; no private data migration required. Existing private preferences, knowledge and projects remain user-owned. New functionality is available through public operating instructions when fetched; platform custom instructions and connected tools remain subject to their own limits.

## Release policy
Every subsequent release must update this changelog and MANIFEST.json together. Describe new features, behavior changes, compatibility, migration requirements and user actions. Publish additive changes by default. Never require copying the public template over an existing private workspace.

Release announcements are shown when an update check is actually performed and a newer applicable release is found. There is no automatic push notification solely from a GitHub document.
