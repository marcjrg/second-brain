# Pick the integrations you want

After the brief questionnaire and private foundation, show a single integration selection step before starting actual connections. Recommend a bundle based on the user's profile, but let them choose individually. Selection expresses the desire to set up a tool, not blanket permission for every action or data source. Verify each actual connector, service account, scope, and required approval separately.

## Assistant-owned connection workflow

After the person chooses tools and scope, automatically inspect existing connections, account identity and actual capabilities. Perform authorized setup, resource creation, configuration and verification directly when possible. Ask only for unavoidable sign-in, approval or device-only permission; give one precise step and resume rather than handing over a whole installation guide. Prefer authorized one-time background sync and stable, receipt-backed integration over asking a user to refresh or re-enter data for every action. Record what is connected, operational, pending or blocked; don't equate a successful connection with a completed write. Never request excessive scopes or bypass security.

## Recommended integrations

| Tool | Why include it? | Recommendation for Extreme Accountability |
|---|---|---|
| Google Calendar (or supported equivalent) | Appointments, available time, focus blocks, review markers | Recommended; independently useful |
| Google Tasks (or supported equivalent) | Dynamic first-person task/status panel and phone widget | Recommended; independently useful |
| Google Sheets or equivalent private state bridge | Request queue, task mirror, timers, receipt ledger | Recommended if using Apps Script bridge; direct verified APIs may replace part of it |
| Google Apps Script | Scoped task mutations, completion detection, timing/routine engine, audits | Recommended for responsive backend |
| Slack or other verified event route | Delivers approved task/timer signals to the assistant | Recommended for responsive backend; actual wake must be tested |
| Pushover or supported native attention channel | Routine/high attention notifications under approved rules | Optional; recommend only when desired |
| Email | Relevant commitments and messages | Optional, not selected by default |
| Health/fitness | Approved health context or activity/nutrition records | Optional, not selected by default |
| Finances | Approved read-only spending and budget context | Optional, not selected by default |

Standard conversational AI can start with Calendar and Tasks or manual checklist and choose more later. Native scheduled reviews remain useful without the relay. If the user omits a backend dependency, explain which capabilities remain manual or limited; offer equivalent supported components, never activate a dependency without permission. Extreme Accountability remains in limited/manual mode until required end-to-end event and timer capability is actually verified.

## UI behavior

- When a real functional multi-select input is supported, present a single checklist with individually selectable controls. Show recommendations and optional components, allow opt-in/out and review the selected bundle. Do not claim plain text checkmarks or Markdown are interactive. No permanent response footer.
- Where only radio/single-choice pickers are available (including a chat interface that cannot render a multi-select checklist), present choices one tool at a time with buttons **Include [tool] / Skip [tool] / Choose later**. Keep a compact selection progress indicator and actual selected/skipped state in the conversation; after choices, show summary. Alternatively offer short bundle choices ("Recommended", "Customize", "Basic only", "Skip") and then use the individual buttons for customization. Do not substitute a static checklist for functioning choices when the person asks to select individually. A typed selection by tool name or number is also valid.
- The user's approved selections can be saved to the verified private preferences and checklist. A proposed/recommended tick is not approval or proof of connection. Record each actual stage as SELECTED, SKIPPED, PENDING, VERIFIED, MANUAL or UNAVAILABLE; show verified status after successful reads/tests. Allow later additions/removal and honor opt-out.
- Do not make the user approve or reconnect already authorized tools unnecessarily. For each selected tool, check whether the correct account and permissions are already configured; if yes proceed to testing, if not guide connection. Follow [Dot installation](../modules/life-management/DOT_INSTALLATION.md) in dependency order.
- Do not automatically configure sensitive optional domain integrations; user separately approves scope. If user doesn't want to continue now, preserve the setup plan and agreed weekly check-in; no additional task unless authorized.
