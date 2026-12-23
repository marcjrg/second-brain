# Second Brain

A modular personal operating framework for ordinary AI chats and proactive personal assistants, with a private per-user workspace. Organize knowledge, manage projects, and turn personal priorities into action.

## Install with ChatGPT

Copy and paste this sentence into a new ChatGPT conversation or your personal Dot:

> Install Second Brain for me using https://github.com/marcjrg/second-brain/blob/main/INSTALL.md

The installer verifies your capabilities, guides you through a private workspace, and offers the appropriate setup. You do not need a Dot to get value.

[How Second Brain works: full stack](ARCHITECTURE.md) · [First-use explanation](WELCOME.md)

## Two ways to use Second Brain

| Standard ChatGPT or another conversational AI | Proactive assistant (ChatGPT Dot recommended) |
|---|---|
| Learn, plan projects, organize private knowledge, draft schedules and review progress in conversation. | Everything in the standard track, plus authorized background check-ins, calendar/task integrations, adaptive task controls, timers and reminders. |
| You return to the chat or use verified native reminders; no invisible agent is assumed. | Use verified events and timers to wake the assistant, evaluate current priorities and act within your chosen boundaries. |
| Start with the tools you have; manual handoffs work. | Begin with a small pilot; add services only after end-to-end tests. |

**[Life Management](modules/life-management/README.md)** is a core part of Second Brain, not a software-development-only feature. It coordinates daily responsibilities, meetings, health, household upkeep, finances, learning, and personal or professional projects. You decide what is in scope, how often to check in and how much help is welcome.

- [Operating protocol](modules/life-management/OPERATING_PROTOCOL.md): goals, planning, task states, accountability, project handoffs, recovery and review.
- [Dot setup guide](modules/life-management/DOT_SETUP.md): Google Calendar, Google Tasks (including the phone widget), Google Apps Script, Slack, optional Pushover, receipts, and configuration options.
- [Validation checklist](modules/life-management/ACCEPTANCE.md): test capabilities before relying on them.

## Everyday use

Choose Always On or On Demand. The assistant answers ordinary questions normally, with no permanent menu or response footer. Ask naturally to change modes, save knowledge, plan a project, or manage your day. Standalone `!` means recovery; `?` means help.

See [SECOND_BRAIN.md](SECOND_BRAIN.md) for the operating contract, [onboarding](onboarding/PROTOCOL.md), [preferences](schema/PREFERENCES.md), [settings](settings/PROTOCOL.md) and [acceptance tests](tests/ACCEPTANCE.md).

## Projects and optional development tools

Project Mode organizes complex work independently of communication style. Life Management can coordinate its priority, milestones and time blocks; the project's own records still govern execution.

When Project Mode is invoked, [environment-aware activation rules](integrations/codex/ACTIVATION.md) distinguish ordinary Chat/Work from verified Codex development. Optional [Codex orchestration](integrations/codex/README.md) provides specialist roles, failure isolation, approval boundaries and supervision guidance. The [experimental Level 2 runner](integrations/codex/runtime/README.md) must be installed, launched and verified separately; mocked tests passed, live compatibility remains unverified.

## Privacy and updates

The public repository contains reusable instructions, never personal plans, credentials, task or calendar records. See [release notes](updates/RELEASES.md), [manifest](updates/MANIFEST.json) and [update protocol](updates/PROTOCOL.md). Ask “Check Second Brain updates”; do not overwrite an existing private workspace automatically.
