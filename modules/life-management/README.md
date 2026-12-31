# Life Management — the personal coordination layer

Life Management helps a person turn intentions into action without turning their life into a rigid checklist. The user owns decisions; the assistant helps reconcile priorities, schedule and capacity, organize projects, make next actions clear, and recover when plans change.

**New in 1.5.0:** [Stateful daily operation and calibrated widget](STATE_AND_WIDGET.md) covers date-bound pauses, silent daily cleanup, 10-minute provisional breaks (opt-in), pinned-list title editing, note-free routing, one screenshot calibration, reference code, tests and adoption steps.

**New in 1.6.0:** [silent continuity watchdog](CONTINUITY_WATCHDOG.md) checks actual state/panel/checkpoints, internal defect repair and API-only routine operation; independent opt-in, no new user alerts.

## Choose your setup

| Profile | What it does | What it requires |
|---|---|---|
| Standard conversational AI | Plan and review days, track goals and commitments, organize project handoffs, draft calendar entries and checklists, use available integrations with approval. | A chat and authorized private workspace. Manual input/review works without connectors. Native scheduled reminders only if actually supported and tested. |
| Proactive assistant (ChatGPT Dot recommended) | Same foundation plus ongoing authorized event-driven task updates, timed follow-ups, calendar management, adaptable status panels, project monitoring and check-ins. | A verified personal assistant with background execution, event/schedule triggers, connector access and ability to communicate when authorized. Equivalent AI products may qualify after testing; a product name is not proof. |

Both tracks support the same goals, state model and review cadence. No need to recreate the private workspace when upgrading. Features are modular: turn on only those useful to you.

## First configuration

1. Ask what the person wants help with: household, personal admin, health/fitness, finances, learning, professional development, social plans, or active projects. They may select a subset, add modules, or decline any category.
2. Agree on outcomes, actual deadlines, priorities, available time, routine vs. one-off commitments, and how the person wants assistance to feel. Ask about preferred communication, notifications, quiet time, breaks, check-in frequency and how to pause/stop.
3. Choose review cadence (daily plan, weekly review, optional monthly/quarterly/yearly objectives) and project status cadence. Recommend one small trial rather than universal intensive monitoring.
4. Verify private GitHub workspace, task/calendar access, scheduler/event delivery and notification access individually. With ordinary chat, present a manual plan and let the user decide whether they want reminders.
5. For a proactive assistant, offer a native setup reminder after the [questionnaire](../../onboarding/QUESTIONNAIRE.md), guide through [staged setup](../../onboarding/STAGED_SETUP.md) and the [detailed Dot installation](DOT_INSTALLATION.md), then [acceptance tests](ACCEPTANCE.md). Do not enable background or outbound actions just because this guide was read.
6. Record approved choices and capability results privately. Show what is operational, what is manual and what is not yet verified. Schedule the first agreed review only after approval.

## Suggested workflows

- Morning: silently prepare priorities before the user's chosen start; when they are available, agree on the plan and first action.
- During work: distinguish start, progress, pause, completion, pivot and blockers; adapt dynamically. Avoid requiring unnecessary return to chat.
- At the end of the day: archive completed work, expire obsolete routine/status controls without marking them complete, preserve real open commitments, prepare tomorrow.
- Weekly meeting: numbered agenda, project and life area review, upcoming calendar, workload, blockers and decisions. No fixed end if the user prefers a text meeting that concludes by agreement.
- Project management: [combine with Project Mode](PROJECT_COORDINATION.md) to break complex goals into actionable steps, execute authorized work and coordinate priorities, milestones, focus blocks and follow-ups across personal and work projects. Use scoped handoffs and verified progress, not unnecessary polling.

See [operating protocol](OPERATING_PROTOCOL.md) for state and accountability rules. See [full stack](../../ARCHITECTURE.md) for how all components fit together.

For the optional intensive initiative profile, see [Extreme Accountability](EXTREME_ACCOUNTABILITY.md), including the concrete task-state, follow-up, rest and stop sequence.
