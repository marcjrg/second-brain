# Second Brain

A modular personal operating framework for ordinary AI chats and proactive personal assistants, with a private per-user workspace. Organize knowledge, manage projects, and turn personal priorities into action.

## Try Second Brain

Copy and paste this message into a new ChatGPT conversation or your personal Dot:

> Introduce me to Second Brain using https://github.com/marcjrg/second-brain/blob/main/INSTALL.md. Read the public welcome and explain how it works, then ask whether I want to install it. If I choose to install, check whether GitHub is connected, help me connect it if necessary, and set up my own private workspace using the authorized tools. If a connection or action is unavailable, guide me through the missing step. Do not install or change anything until I agree.

You will receive the welcome first and choose whether to install or just learn about it. If you choose to install, the assistant checks GitHub access, helps connect it if needed, and guides or performs private workspace setup using the capabilities it actually has. You do not need a Dot to get value. The assistant handles authorized setup, updates and routine operations wherever possible; you make decisions and approve necessary access, not operate the backend.

[How Second Brain works: full stack](ARCHITECTURE.md) · [First-use explanation](WELCOME.md)

## Two ways to use Second Brain

| Standard ChatGPT or another conversational AI | Proactive assistant (ChatGPT Dot recommended) |
|---|---|
| Learn, plan projects, organize private knowledge, draft schedules and review progress in conversation. | Everything in the standard track, plus authorized background check-ins, calendar/task integrations, adaptive task controls, timers and reminders. |
| You return to the chat or use verified native reminders; no invisible agent is assumed. | Use verified events and timers to wake the assistant, evaluate current priorities and act within your chosen boundaries. |
| Start with the tools you have; manual handoffs work. | Begin with a small pilot; add services only after end-to-end tests. |

Start with the [personalization questionnaire](onboarding/QUESTIONNAIRE.md) and [staged installation](onboarding/STAGED_SETUP.md), add only the capabilities you want, and optionally schedule a reminder to finish setup using ChatGPT's native scheduler.

**[Life Management](modules/life-management/README.md)** is a core part of Second Brain, not a software-development-only feature. It coordinates daily responsibilities, meetings, health, household upkeep, finances, learning, and personal or professional projects. You decide what is in scope, how often to check in and how much help is welcome.

- [Operating protocol](modules/life-management/OPERATING_PROTOCOL.md): goals, planning, task states, accountability, project handoffs, recovery and review.
- [Dot setup guide](modules/life-management/DOT_SETUP.md): Google Calendar, Google Tasks (including the phone widget), Google Apps Script, Slack, optional Pushover, receipts, and configuration options.
- [Detailed Dot installation runbook](modules/life-management/DOT_INSTALLATION.md): sequentially configure and test the bridge, task mutations, event relay, timers, receipts and notification outbox.
- [Stateful daily operation and calibrated widget (1.5.0)](modules/life-management/STATE_AND_WIDGET.md): day reset, scoped pauses, default break, note-free API, one-screen calibration and reusable reference tests.
- [Silent continuity watchdog (1.6.0)](modules/life-management/CONTINUITY_WATCHDOG.md): detect missing next steps/checkpoints, technical self-repair, and API-only routine controls.
- [Validation checklist](modules/life-management/ACCEPTANCE.md): test capabilities before relying on them.

## Everyday use

Choose Always On or On Demand. The assistant answers ordinary questions normally, with no permanent menu or response footer. Ask naturally to change modes, save knowledge, plan a project, or manage your day. Standalone `!` means recovery; `?` means help.

See [SECOND_BRAIN.md](SECOND_BRAIN.md) for the operating contract, [onboarding](onboarding/PROTOCOL.md), [preferences](schema/PREFERENCES.md), [settings](settings/PROTOCOL.md) and [acceptance tests](tests/ACCEPTANCE.md).

## Projects and optional development tools

Project Mode organizes complex work independently of communication style. Life Management can coordinate its priority, milestones and time blocks; the project's own records still govern execution.

When Project Mode is invoked, [environment-aware activation rules](integrations/codex/ACTIVATION.md) distinguish ordinary Chat/Work from verified Codex development. Optional [Codex orchestration](integrations/codex/README.md) provides specialist roles, failure isolation, approval boundaries and supervision guidance. The [experimental Level 2 runner](integrations/codex/runtime/README.md) must be installed, launched and verified separately; mocked tests passed, live compatibility remains unverified.

## Privacy and updates

The public repository contains reusable instructions, never personal plans, credentials, task or calendar records. See [release notes](updates/RELEASES.md), [manifest](updates/MANIFEST.json) and [update protocol](updates/PROTOCOL.md). Ask “Check Second Brain updates”; do not overwrite an existing private workspace automatically.
