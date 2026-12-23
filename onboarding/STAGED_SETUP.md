# Staged installation — start useful, upgrade when ready

The detailed tool setup here focuses on ChatGPT, particularly personal ChatGPT Dots. Other assistants may use the same framework with equivalent capabilities. The user need not install everything on day one.

**Default throughout:** the assistant completes all safe, authorized installation and repair steps it actually can. Discover existing capabilities, reuse configured resources, group related required approvals without broadening scope, and avoid repeated manual work. Whenever a person must act, give the smallest specific step, then resume, test and record the outcome. Do not confuse fewer user actions with fewer authorization checks.

## Phase 0 — Welcome and questionnaire

Present the public welcome and install/learn/not-now choice. After installation consent, verify GitHub connection and offer [personalization](QUESTIONNAIRE.md). Keep an explicit checklist of approved/open installation steps, not passwords or secrets. If GitHub setup is pending, the questionnaire can still be completed and native reminders offered.

## Phase 1 — Install the private foundation and keep momentum

During the questionnaire, immediately after the initiative choice, offer an actual recurring weekly planning meeting. Explain its use for reviewing progress and setting weekly priorities aligned to monthly, quarterly and annual objectives. Ask day, start time and timezone. If agreed and the scheduler works, create one native recurring meeting task immediately; this can discuss unfinished setup as well as plans, with a numbered agenda. Do not wait for the advanced backend. Immediately after the weekly meeting selection, offer quiet daily plan preparation before waking. Ask the usual wake time/range and choose a sufficiently earlier prep time (about two hours before earliest wake, unless otherwise specified), explicitly state it and give an option to change. Schedule after opt-in using verified native capabilities, with no waking user notification if supported. Do not ask an extra timing question unnecessarily. If no end time is wanted, use a start marker and close by agreement. If it already covers ongoing setup, no extra native reminder is necessary. Otherwise, after the questionnaire offer an optional setup-only reminder (if supported). Example:

> Would you like a reminder to finish setting up Second Brain? We can check once this Sunday, or make a weekly setup session at a time you choose until we finish. You can also skip it.

If authorized, create one native scheduled task with chosen time and timezone; store the purpose, verified status, and stop condition. For a Dot, ask the Dot to set it up in its private chat; review Scheduled/Activity. For regular ChatGPT use its supported scheduled tasks where available, or a calendar/manual reminder. Test a harmless reminder separately only with permission. Did the run occur, and did the user receive the expected result later? Do not claim it will always run at an exact time. If the user is already using a recurring meeting task, reuse it. When setup completes, stop the setup-only task or explicitly convert it to weekly review with consent.

Keep the initial questionnaire short; proceed promptly with the verified private workspace, Calendar, Tasks and optional Dot backend. Defer detailed domain objectives and cadence/notification refinement to the first weekly review or small pilot. Proceed with [installation](../INSTALL.md): verify user's own private GitHub repo, templates, preferences, compact custom instructions and readback. Offer to activate basic standard-chat or Dot Life Management: review day, propose tasks, calendar holds, follow progress. A native reminder plus manual task updates is useful while the backend remains unconfigured.

### Explain native scheduling limits when relevant

Consult [current ChatGPT scheduled task documentation](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt) and the account's live scheduler before quoting limits. As documented at the time this guide was prepared, ChatGPT's active task quotas depend on the plan (for example, Plus supports five active tasks); hourly recurrence is available on eligible paid plans, while Free is more restricted. Scheduled times can drift and event subscriptions have independent limits and can group events. Do not claim these numbers apply identically to every Dot or assistant; verify availability and actual timing. For Dot behavior consult [Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Keep native tasks consolidated; never stagger tasks or relay routes to circumvent service limits.

Ask what they want next: continue with native/manual scheduling, or opt into richer Dot integrations for more responsive task changes and timer state. For Extreme Accountability explicitly explain that its frequent event-responsive follow-through needs verified task completion events, timers and a reliable request/receipt backend; native scheduled tasks support weekly/periodic reviews, not that level of responsive monitoring. Be clear that Google Apps Script can maintain a private minute-polled queue and detect events, not guarantee the AI will wake in a minute. The assistant's platform still determines which events wake it and how frequently; quotas and delivery delays remain.

## Phase 2 — Connect everyday tools (optional)

First present the [interactive integration selection checklist](INTEGRATION_CHECKLIST.md) with recommendations and individual opt-in/out before actual connections. Start with [Google Calendar and Tasks](../modules/life-management/DOT_INSTALLATION.md#stage-1-calendar-and-task-panel) rather than all services simultaneously. Ask whether they want appointments, focus blocks, weekly review markers and task checkboxes managed. Demonstrate a dedicated list, concise phone widget and one native calendar event. Use readback and remove synthetic artifacts. No invitations or external actions absent clear approval.

## Phase 3 — Responsive backend (optional for verified Dot or equivalent)

Follow the [detailed Dot backend install runbook](../modules/life-management/DOT_INSTALLATION.md). In the user's own private resources, connect the Google Sheets bridge, Google Apps Script worker and timer engine, a verified Slack event route, then optional push notifications. Independently test each part and the complete chain, including checkoffs, timers, receipts, cancellations and pause. Keep native setup reminder while this is unfinished if the user wants it. A Slack post or API acceptance does not prove the assistant woke. Never bypass authentication, platform permissions, quotas or notification rules.

## Phase 4 — Small supervised real pilot

Choose one meaningful domain or project focus block for a day, agree timing and progress checks, update the panel before alerts, verify receipt/outcome, and adapt based on feedback. Then incorporate approved daily/weekly reviews, additional domains or project milestones. Make the system as quiet or active as the user chooses. Do not activate a high-frequency follow-up or third-party accountability policy by default.

## Phase 5 — Close setup and review

Show the capability matrix: public/allowed private GitHub read/write, native scheduler, Calendar, Tasks, bridge, dispatcher, actual Slack wake, optional notification, receipt audit, pilot. Mark VERIFIED / MANUAL / PENDING / UNAVAILABLE and include unresolved setup steps. Complete only once required items are verified; do not claim turnkey live deployment from documentation alone. Reconcile native setup reminder, routine timing and duplicate alert paths. Stop or convert the reminder only after the user approves its new purpose. 
