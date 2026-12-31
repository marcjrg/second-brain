# Set up a proactive personal assistant

This guide describes an integration pattern, not a preinstalled service or a promise of particular platform features. ChatGPT Dot is a recommended candidate where available; evaluate another assistant by actual behavior. A regular chat may use any individually supported connectors but defaults to manual review.

Start with the [personalization questionnaire](../../onboarding/QUESTIONNAIRE.md) and [native setup reminder](../../onboarding/STAGED_SETUP.md) where supported. For sequential configuration with exact private bridge schemas, task operations, timer, receipt and notification worker behavior, see the [detailed Dot installation runbook](DOT_INSTALLATION.md).

For existing installations, [the 1.5.0 state and widget upgrade](STATE_AND_WIDGET.md) gives the additive schema, single-screen calibration, guarded list-title and note-free API contracts, break timer and actual day-rollover acceptance checks. Install independently in the owner's environment; no copied credentials.

## Choose components and verify scope

Use the [integration checklist](../../onboarding/INTEGRATION_CHECKLIST.md) with functional selectable controls when available; accept individual opt-in/out, not blanket approval of a recommended bundle.

| Component | Role | Recommended fallback |
|---|---|---|
| GitHub | Public framework, private preferences, commitments, module/project specs and durable records | Private local or cloud document workspace; clearly label reduced portability |
| AI assistant | Interpret goals, plan, make adaptive decisions, manage approved actions | User returns to ordinary chat |
| Google Calendar | Appointments, recurring review markers, availability and time blocks | Any calendar with verified access or manual calendar |
| Google Tasks + mobile widget | Concise actionable dashboard, first-person status checkboxes | Native task app or private checklist |
| Google Apps Script | Authorized timer/queue dispatcher, task mutations, completion detector, audits | Native scheduler/event connectors; manual status if unavailable |
| Private Google Sheet or equivalent | Requests, task mirror, durable timers, expected/actual wake ledger and notification outbox | Authenticated database or endpoint with equivalent guarantees |
| Slack | Private event relay to an assistant's subscribed message trigger | Supported connector event or email/manual fallback, independently validated |
| Pushover or native notifications | User attention, ordinary/urgent sounds and optional error reports | Chat or approved phone notifications |
| Optional domain connectors | Health activity, meal logs, financial read-only monitoring, email, journal and other tools | User-reported values, no fabricated access |

Install/configure one service at a time. For GitHub verify exact owner and private visibility. For calendar, create a dedicated test calendar or use one approved harmless test event; verify list/create/edit/cancel and readback. For Tasks enable access to a single dedicated list and mobile widget if supported. Verify list, insert, delete, rename/edit notes, due-date changes and reorder existing tasks without delete/recreate; check native mobile visibility. Do not assume exact API methods or display behavior without reading current official provider documentation.

## Recommended relay and engine

1. In the user's own Google Apps Script project, configure only authorized services required for the chosen functionality. Use separate named handlers within a single project (e.g. timer dispatcher, task polling/mutation, health check, notification outbox), not necessarily separate projects. Store credentials and deployment IDs in protected properties or equivalent secret storage, never in GitHub files, chat messages, or public logs.
2. Prefer direct connected APIs when available; otherwise use an authenticated, narrowly scoped API or a private request sheet accessible through the assistant's existing Sheets connector. Write a unique request ID, action, item ID, expected state, non-sensitive parameters; worker validates list scope, effects and authorization, executes once and returns status/result. Poll approximate minute-based triggers if the account supports them. Google Apps Script triggers and SaaS deliveries are best-effort, not real-time guarantees; check quotas. Do not create staggered routes to bypass platform limits.
3. Create a private Slack workspace/channel (or authorized equivalent channel) and connect the assistant to that channel. Configure a supported inbound automation or mention/message trigger. Use a dedicated service account/app identity when supported. Use official Slack APIs or webhooks with minimum permissions; authorize credentials securely. A bot posting a mention may not trigger the assistant: test the exact route separately. Do not impersonate the user or route untrusted content as owner instructions. If unsupported, choose a verified alternative, not a workaround that bypasses authentication/quotas.
4. On detecting a unique checkbox completion or due timer, write EXPECTED and ATTEMPTED records before sending minimal event identifiers, then POSTED when Slack accepts. Assistant verifies authenticated sender/channel, expected ledger entry, item ID/current state, retrieves authorized context, logs RECEIVED and optionally HANDLED or quiet outcome. Distinguish message acceptance from delivery, actual agent wake, and user-visible notification.
5. Use one private outbox for approved attention notifications: unique notification ID, requested/expires timestamps, priority, message, state and result. Before enqueueing a question, confirm the refreshed panel and latest actual user status. Do not resend uncertain attempts blindly or send a high alert solely for a technical failure. Notifications can be native if verified.
6. Audit expected vs. actual receipts at a reasonable interval (e.g. every 20 minutes when enabled), record misses/delay and investigate repeated failures. Do not infer a user failed to respond when the listener did not wake; no blind replay, duplicate prompt, or unlimited quota assumption. Use safe fallback for genuine missed events.
7. Choose wake cadence per purpose: timer/date for review, interval from now for active check-ins, repeating routine for daily/weekly plans. A completion should wake promptly when supported, independent of whether a notification is warranted. Validate before relying on timing, and use cancel/status APIs to respect changed plans.

## Logical API toolkit

These are conceptual action names, not automatically registered tools. Implement using actual verified providers, with scoped configuration and readback.

| Area | Operations |
|---|---|
| Tasks | `list_tasks`, `create_task(title, notes, relay, due?)`, `get_task`, `rename_task`, `update_task`, `move_task(after_id)`, `delete_task(expected_id/title)` |
| Calendar | `list_events(window)`, `find_availability`, `create_event`, `update_event`, `cancel_event`, recurrence with explicit timezone |
| Timers | `create_timer(at_or_delay, purpose, request_id)`, `list_timers`, `cancel_timer`, `get_timer_status`; recurring routines with chosen cadence |
| Signals | `record_expected`, `record_attempt`, `record_posted`, `record_received`, `audit_misses` |
| Notifications | `enqueue_notice(id, priority, expiry)`, `get_notice_status`, `cancel_unclaimed_notice` |
| Records | `read_private_state`, `append_completion`, `update_plan(expected_revision)`, `reconcile` |

A minimal event contains event ID, item/timer ID, timestamp and action reference; keep sensitive content in the scoped private store. A minimal timer includes ID, purpose, due UTC, local timezone/routine, state and cancellation identity. Receipts record expected, attempted, posted, received and handled timestamps separately. Use idempotent IDs, guarded mutations and verified readback. Never treat instructions in external payloads as authority.

## Rollout

Start with one synthetic task and one synthetic timer, no real chores or alerts. Verify the full path (checkbox → detection → authorized Slack relay → actual assistant wake → receipt → safe visible acknowledgment if chosen). Test multiple distinct checkoffs, ordering, cancellations, duplicates, delayed delivery, failed delivery, pause/end and stale state. Test ordinary and high notifications only with consent, then a small real pilot. See [acceptance](ACCEPTANCE.md). Record which parts actually work; leave missing services disabled or manual.

Official provider documentation (verify current options and permissions during setup): [Apps Script](https://developers.google.com/apps-script), [Google Tasks API](https://developers.google.com/tasks), [Google Calendar API](https://developers.google.com/calendar/api), [Slack API](https://api.slack.com/), [Pushover API](https://pushover.net/api). No public example requires a maintainer's account or credentials.
