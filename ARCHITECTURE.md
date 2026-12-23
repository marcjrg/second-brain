# How Second Brain works — the full stack

Second Brain is a portable operating framework, not a standalone AI model. **GitHub is the core**: the public repository supplies reusable behavior, modules, documentation and updates; your own verified private repository holds your goals, preferences, project registry, decisions, and durable handoffs. The assistant reads current authorized context and applies it to your work. GitHub is not itself a scheduler or a memory service.

## Full stack at a glance

```text
                        YOU
                chat, voice, task widget
                         |
        AI: regular chat OR proactive personal assistant
                         |
              Second Brain operating logic
           /             |                \
    Knowledge Vault    Life Management    Project Mode
           \             |                /
          Public GitHub framework + private GitHub state
                         |
            Authorized apps and private live state
          /               |                \
   Calendar & Tasks      Scheduler       Domain connectors
                         and event relay
              (Apps Script → Slack → assistant)
                         |
            Verified receipts + notification layer
               (native chat / optional Pushover)
```

| Layer | Purpose |
|---|---|
| GitHub public framework | Versioned operating rules, reusable modules, setup guides and updates. Safe to share. |
| GitHub private workspace | Your durable preferences, goals, project and module decisions, approved knowledge and handoffs. No secrets or raw sensitive data in public files; store sensitive operational data in appropriate private services. |
| AI coordination | A regular ChatGPT chat (or another AI) helps plan, reason, learn, manage projects and review progress when you interact. A verified proactive assistant such as ChatGPT Dot can also react to permitted scheduled or app events when available. |
| Modules | Life Management coordinates priorities, real-life responsibilities and projects. Knowledge Vault retains approved information. [Project Mode and Life Management work together](modules/life-management/PROJECT_COORDINATION.md) to prioritize, execute, verify and follow up on complex work; optional Codex orchestration handles verified development contexts, not all chats. Add private domain modules as needed. |
| Calendar and task interface | Google Calendar manages events and review times. Google Tasks provides an external checklist and mobile widget; the assistant can adapt it based on reported progress if list/read/write integration is verified. Alternatives work if capable. |
| Automation | Google Apps Script (or equivalent) can maintain approved timers, request queues and task-state checks. A private Sheet or database holds current requests, expected events, actual receipts and completion history. |
| Event delivery | Slack or another supported event connector can notify the assistant that a task changed or a timer is due. The assistant must verify the event and read fresh state before acting. No claim of instantaneous wake; measure actual delivery and respect quotas. |
| User attention | Chat, native notification or Pushover can tell you the next step, ask a status question or notify you of an agreed break end. Configure frequency, quiet time, priority and stop conditions. |
| Optional domain apps | Email, documents, health trackers, financial read-only monitoring and similar sources, only if individually authorized and available. Manual reporting is a valid fallback. |

## Responsibility and minimal user effort

The assistant owns the operational work within the approved scope: discover capabilities, reuse connections, create or configure necessary resources, run updates, reconcile state, check receipts and solve failures. The user owns their goals, decisions, access choices and unavoidable account/device approvals. Prefer direct supported APIs, event-driven or scheduled background work and one-time device authorization over repeated manual actions. A server-side relay is not proof of a device-side write; record and verify downstream acceptance, deduplicate requests, and tell the user about a material blocker only after attempting safe recovery. If a platform lacks an action or background capability, distinguish that limit from an unconfigured tool and offer the least burdensome supported fallback. Never bypass required permission or platform safeguards.

## Example

You decide to spend time on a project today. The assistant consults your private priorities and calendar, agrees a work block and exposes a concise “I'm starting” checkbox. Checking it is a status report, not completion. In a verified proactive installation, Apps Script detects the change and posts a minimal event to the private Slack relay; the assistant wakes, records receipt, rechecks current state and updates the panel to finish/pause/stuck/pivot choices. At an agreed progress check, it checks actual status and sends only a useful notification, after updating the panel. Completion and decisions are recorded privately. With ordinary chat, you report progress directly and the assistant does the same planning and recordkeeping when you return.

## Persistent setup and custom instructions

Use a short, reviewable bootstrap, never the full framework pasted into every instruction field. Include the operating-contract link, actual verified private repository and preferences links, activation preference, and natural-language commands. See [INSTALL.md](INSTALL.md) for the copyable template. Keep the full instructions versioned in GitHub; use private files for domain-specific choices and stable decisions.

- **Regular ChatGPT:** when supported, merge the bootstrap into account custom instructions or a relevant Project's instructions. If unavailable, paste it into a new chat. Do not overwrite unrelated instructions. A fresh chat is not guaranteed to know prior private work without authorized retrieval.
- **ChatGPT Dot / equivalent persistent assistant:** use its own supported personalization/instructions if available. A Dot can carry preferences and ongoing work across interactions; connected services and scheduled events are separate capabilities. Use a short bootstrap oriented to the assistant's own verified identity and approved responsibilities; no fixed name required. Store durable operating rules and handoffs in private GitHub, not in one chat or a huge custom-instruction prompt. If no editable assistant instructions are available, set the bootstrap in conversation and maintain verified private records. Do not assume global ChatGPT settings automatically apply to a Dot or vice versa.
- Custom instructions do not grant permissions, enable background tasks, expose connectors, or guarantee persistent state. Confirm capabilities and settings separately; update bootstraps with owner approval.

## First activation explanation (show once)

On installation/invocation or first explicit activation, present the short explanation in [WELCOME.md](WELCOME.md) immediately before any configuration, then offer install, learn more or not now. If installing, check authenticated GitHub connector capability and guide a missing connection before creating the private workspace. In later ordinary chats, do not repeat it or burden unrelated answers. When asked "How does Second Brain work?", provide the same stack explanation, adapting to what is actually installed and clearly distinguishing configured from optional.
