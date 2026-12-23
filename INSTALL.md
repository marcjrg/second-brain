# Install Second Brain

This file is the authoritative, self-contained installation and onboarding procedure for an AI assistant. The **shareable introduction and optional installation prompt** is:

> Introduce me to Second Brain using https://github.com/marcjrg/second-brain/blob/main/INSTALL.md. Read the public welcome and explain how it works, then ask whether I want to install it. If I choose to install, check whether GitHub is connected, help me connect it if necessary, and set up my own private workspace using the authorized tools. If a connection or action is unavailable, guide me through the missing step. Do not install or change anything until I agree.

Do not require users to paste any other technical instructions. The old "Install Second Brain for me using ..." prompt still works, but show the welcome and obtain affirmative opt-in before setup.

## Installation principles
- **Assistant-owned installation:** choose the shortest supported path to the approved outcome. Detect installed connectors, account state, existing resources, permissions and tool capabilities before asking. Use authorized tools to create, configure, connect, test, document and clean up as much as possible. Reuse valid connections and permissions; never repeatedly ask the user to approve the same already authorized operation. Only hand off genuinely unavoidable account sign-in, OAuth consent, device-only permission, user choice or other required approval. State exactly what the user must do, minimize steps, and resume automatically when feasible; verify actual end-to-end operation afterward. Prefer ongoing background integrations that remove recurring user work, not manual instructions for each transaction. Never grant broader access or bypass safeguards merely to reduce friction.
- Public framework: https://github.com/marcjrg/second-brain . Operating contract: [SECOND_BRAIN.md](SECOND_BRAIN.md).
- Personal data, private preferences, records and project references belong in the user's own **private** repository, never the public framework.
- Verify identity, permissions, visibility, files and tool results; do not claim a completed step without evidence.
- Be resumable and idempotent. If a workspace exists, inspect it and offer non-destructive repair/update. Never overwrite existing records or user custom instructions without review.
- Obtain appropriate approval before creating repositories, publishing information, changing permissions or making consequential modifications.

## Guided installation sequence

### 1. Welcome, opt-in and capability detection

1. Read the public [WELCOME.md](WELCOME.md) immediately, through authorized GitHub retrieval if available or ordinary public web/browser retrieval if it is not. Public read access does not require a connected GitHub account. If no public retrieval is possible, explain the accessible high-level idea (GitHub-centered private workspace, AI, project/life management and optional integrations), indicate that the exact welcome cannot be loaded, and give the direct welcome URL. Do not claim it was read.
2. Present the welcome before setup, then ask whether the person wants to **Install Second Brain**, **Learn more**, or **Not now**. When functional buttons are supported, place those three selectable options directly beneath the full welcome in the same first interactive response; do not send the welcome text alone followed by an avoidable second question. Use numbered text choices only when interactive choices are unavailable. A pasted invitation never authorizes installation, a repository write, account connection, or settings change. If they only want to learn, explain without mutations. If they decline, stop.
3. After affirmative installation consent, immediately check actual GitHub connector availability, authenticated identity and harmless read capability. Distinguish public browsing from authorized private GitHub access. If already connected, do not request reconnection unnecessarily. Determine separately which operations are supported: create repository, read/write contents, visibility and owner checks.
4. If the connector is not installed/connected or an authentication read fails, first explain the specific blocker, then use the available plugin/app discovery and connection UI to offer the actual GitHub integration and consent flow (if available). Otherwise direct the user to the [ChatGPT plugin directory](https://chatgpt.com/plugins) or their assistant's current integrations settings, find GitHub, connect their own account and review the requested permissions; select a scope that permits their intended private workspace. Exact menus depend on platform and client. Do not ask for passwords, tokens, or excessive account permissions in chat. GitHub account creation/sign-in and consent occur through the provider/user when required. Wait for the user to finish and retry a harmless authenticated read; do not claim access merely because they clicked connect.
5. If no connector or repository creation/write capability exists, offer the verified manual fallback in Step 2 or the capability fallback below. Do not block access to the explanatory material or standard-chat planning; clearly mark repository-dependent persistence unverified.
6. Once installation is selected, follow [personalization questionnaire](onboarding/QUESTIONNAIRE.md), in small batches, even if a GitHub connection remains pending. Immediately after the initiative question, offer an ongoing weekly planning meeting (monthly, quarterly, annual objectives as relevant) and agree day/time; use a verified native recurring task immediately if approved. Next ask whether the day should be prepared quietly before the usual wake time; choose a reasonable earlier prep time after opted-in wake-time answer, and set the approved native preparation routine if verified. Keep basic questionnaire brief; segue into connected apps and backend rather than exhausting domain planning. After the questionnaire, offer a distinct installation-continuation reminder only when useful and not covered by that meeting. Neither requires GitHub or advanced integrations. See [staged setup](onboarding/STAGED_SETUP.md). Detect regular chat vs. verified proactive assistant. Once the connection is verified, summarize private workspace scope, obtain authorization and proceed to setup. Ask for additional approvals only where necessary; automate reversible authorized steps and verify results.

### 2. Create or locate the private workspace
Use the verified GitHub connection to find the user's authenticated owner and check for an existing `second-brain-personal` repository. If creation is supported, present the intended owner/name/Private visibility and obtain the repository-creation approval as required. Then create it with **Private** visibility; do not ask the user to manually create it if an authorized creation action is supported. If creation is unavailable, give the user the direct GitHub link, then resume automatic population once the user returns and verifies the repository:
https://github.com/new?name=second-brain-personal&description=My%20private%20Second%20Brain%20workspace

Instruct the user to select their own account as owner, select **Private**, create the repository, and return to the chat. The URL does **not** guarantee privacy or owner selection. Verify ownership and privacy after creation; do not write personal data until confirmed. If the name is unavailable, support an alternate name and use its actual verified URL.

### 3. Install and verify
Validate selections against [schema/PREFERENCES.md](schema/PREFERENCES.md); use [template/private/README.md](template/private/README.md) and its template files as the source for new private workspaces. Install the compatible private workspace template from an **actually available and verified** framework release. If no published template/release exists, disclose that and provide the necessary minimal files from verified sources; never invent a release. Private workspace should include personal config, Knowledge Vault structure, project registry and private extensions where available. Standardize the primary preferences file at `config/preferences.yaml` on the verified default branch; create and read it back only after private visibility and write authorization are verified. If another configuration path already exists, preserve it and use its actual verified path instead of inventing a file. Link to a pinned compatible public framework version when versioned releases exist; otherwise identify the exact verified commit as the provisional reference. Never silently import private data. Read back installed files; test authorized harmless save/retrieve/update if the implementation supports it, and clean up test records safely. Record limitations.

### 4. Choose activation and configure ChatGPT
Use the activation choice already captured during the onboarding questionnaire. If unanswered, ask **one concise question** before generating instructions:

**How should Second Brain run?**
- **Always On (recommended):** Apply the framework quietly from the start of each chat. Collaborative / One-on-One Instructor is the automatic initial style on new installations; do not ask for a communication personality during setup. Preserve a previously chosen style on reinstall.
- **On Demand:** Keep the user's existing assistant behavior until they say **"Activate Second Brain"** or **"Second Brain on"**. **"Deactivate Second Brain"** or **"Second Brain off"** returns to the user's normal instructions. Explicit `!` and `?` commands remain available in either state.

Do not presume the user's choice. Explain that activation is conversational/configurational, not a guaranteed cross-chat persisted toggle. With On Demand, a new chat starts inactive unless the user explicitly changes that preference. With Always On, each new configured chat starts active. The user may change their preference later.

**Preserve existing custom instructions.** For a Dot, use its own supported personalization settings or conversational bootstrap; verify them separately from global ChatGPT settings. See [architecture](ARCHITECTURE.md#persistent-setup-and-custom-instructions). Ask users to review their current instructions and **append or merge** the minimum compatible Second Brain bootstrap rather than replace unrelated preferences. Avoid duplication and conflicting directions; ask before altering existing text. Favor a compact addition and disclose if the platform character limit prevents it. Provide a copyable snippet, not a full rewrite unless requested. Detailed behaviors stay in GitHub.

Use the verified public URLs and the user's **actual verified private workspace URL AND direct private preferences-file URL**, never the maintainer's private workspace. Obtain the repository default branch and confirm the preferences file exists and is readable before putting its URL in custom instructions. A GitHub URL is not access permission; verify authorized private read access separately. Keep these four paths explicit, with one-line fallback descriptions:
- Operating contract: https://github.com/marcjrg/second-brain/blob/main/SECOND_BRAIN.md
- Collaborative / One-on-One Instructor: https://github.com/marcjrg/second-brain/blob/main/modes/COLLABORATIVE.md
- `!` Recovery: https://github.com/marcjrg/second-brain/blob/main/core/recovery/PROTOCOL.md
- `?` General Help: https://github.com/marcjrg/second-brain/blob/main/core/help/PROTOCOL.md

#### Compact bootstrap template
Replace `[ACTIVATION]` with one of the activation sentences below, `[VERIFIED_PRIVATE_REPO_URL]` with the verified private repository URL, and `[VERIFIED_PRIVATE_CONFIG_FILE_URL]` with the verified direct URL to its configuration file.

```text
Second Brain framework: https://github.com/marcjrg/second-brain/blob/main/SECOND_BRAIN.md
[ACTIVATION]
Default when active: Collaborative / One-on-One Instructor (answer directly; teach clearly when useful): https://github.com/marcjrg/second-brain/blob/main/modes/COLLABORATIVE.md
Private workspace: [VERIFIED_PRIVATE_REPO_URL]. Preferences: [VERIFIED_PRIVATE_CONFIG_FILE_URL] (load directly when relevant and authorized; do not search the public repository to discover my private path).
"!" alone = Recovery (check instructions, modes and verified state; don't repeat actions): https://github.com/marcjrg/second-brain/blob/main/core/recovery/PROTOCOL.md
"?" alone = Help (explain, show options, next steps or status; preserve task): https://github.com/marcjrg/second-brain/blob/main/core/help/PROTOCOL.md
Second Brain updates: https://github.com/marcjrg/second-brain/blob/main/updates/RELEASES.md (check when asked; preserve my private workspace).
On first invocation or explicit initial activation, present the full stack: https://github.com/marcjrg/second-brain/blob/main/WELCOME.md. Do not repeat during ordinary chat.
Respond naturally; no permanent response footer or Modes / Save / Actions buttons. Life Management: https://github.com/marcjrg/second-brain/blob/main/modules/life-management/README.md (use standard chat or verified proactive-assistant track; activate integrations only after approval and testing).
```

**Always On activation sentence:** `Second Brain is active from the first reply in each configured chat; answer directly and consult relevant framework guidance when needed.`

**On Demand activation sentence:** `Second Brain starts inactive each chat. "Activate Second Brain"/"Second Brain on" enables it for this chat; "Deactivate Second Brain"/"Second Brain off" disables it. While inactive, follow my other instructions; ! and ? still work.`

At the start of a new chat, the bootstrap provides public and private paths. Read the private preferences file directly when personalization materially matters; retrieve public modules when relevant. Do not fetch GitHub for every simple factual question. If a read fails, continue with known instructions and disclose only when relevant. If the private file is missing, verify or repair it with approval before claiming setup complete.

The generated snippet is **an example to merge**, not permission to overwrite the user's existing instructions. If space is severely limited, offer a shorter minimal variant preserving the central contract, activation choice and both shortcut URLs, with optional modules loaded from the contract.

Explain Settings → Personalization navigation unless a verified direct settings link exists. The user must paste/apply instructions when the assistant lacks settings-write access. Never insert private credentials into custom instructions.

### 5. Introduce natural-language controls and shortcuts
Teach these prominently once:
- **`!` = Recover Second Brain** (fresh instruction/state audit; full protocol at [core/recovery/PROTOCOL.md](core/recovery/PROTOCOL.md)).
- **`?` = Help me** (explanations, options, recommended next steps, capabilities, task status; full protocol at [core/help/PROTOCOL.md](core/help/PROTOCOL.md)).
- **Activation follows the user's onboarding choice:** Always On starts active; On Demand starts inactive until explicitly activated. Collaborative / One-on-One Instructor is the default. Ask naturally for modes, saves, actions or projects. Do not render a permanent response footer. [Interaction standard](core/interaction/STANDARD.md).

Offer context-specific choices when useful; never force a generic menu. Older installations should remove the obsolete compact-launcher bootstrap line with user approval; preserve all unrelated instructions.

### 6. First-use orientation
After personalization and verified installation, offer short radio/select choices when the platform supports them, otherwise a numbered text menu: **Plan my day**, **Set up Life Management**, **Try Knowledge Vault**, **Start/Resume a Project**, **Get Help**. Give a contextual recommendation and guide one real, authorized, verifiable action. Do not repeat the questionnaire or force additional questions.

### 7. Set up Life Management if desired
Use [Life Management onboarding](modules/life-management/README.md). A standard chat can plan and review manually or use verified native scheduling; a Dot or equivalent may activate approved connectors after individual tests. Present the [integration selection checklist](onboarding/INTEGRATION_CHECKLIST.md) with actual interactive controls where available, then follow the [staged setup](onboarding/STAGED_SETUP.md) and [detailed Dot installation runbook](modules/life-management/DOT_INSTALLATION.md). Agree on cadence, domains, quiet periods, check-in rules and a small pilot; no proactive monitoring is enabled just by reading this document. See the [Dot setup guide](modules/life-management/DOT_SETUP.md) and [acceptance checklist](modules/life-management/ACCEPTANCE.md).

### 8. Completion report
Report separately: verified private repository and privacy, installed files/version, verified direct private preferences-file path and authorized read access, custom instructions **provided versus actually applied**, verified persistence tests, selected profile and capabilities actually verified, unsupported features, and any user action still needed. Do not mark installation complete until necessary verified criteria are met.

## Optional Codex integration (separate from ordinary installation)
When a configured user invokes Project Mode, follow the automatic, environment-aware routing in [integrations/codex/ACTIVATION.md](integrations/codex/ACTIVATION.md). Do not assume that Project Mode itself is Codex or that an assistant can see the UI's Work/Codex mode selection. The baseline instruction watchdog applies to multi-step Project Mode work in every environment. For a user who explicitly chooses agentic Codex software development, direct them to [integrations/codex/README.md](integrations/codex/README.md). Load the Codex extension automatically only for a **verified Codex execution context** and applicable task; otherwise use safe Project Mode fallback. Do not silently install an external controller, spawn Codex workers, alter global configuration, or copy project files on behalf of an ordinary Second Brain installation. Preserve existing project `AGENTS.md` rules and require explicit authorization for public deployments, paid services, permissions changes, secrets handling, and other consequential actions. The external watchdog is NOT ACTIVE until separately deployed and verified; instruction-level checkpoints remain available via Project Mode. A Codex integration does not require modifying private Second Brain configuration schema v1.0 or the existing custom-instructions bootstrap.

## Capability fallback
- **GitHub create + write:** Request approval, create and populate private workspace, verify.
- **GitHub write only:** Supply the direct creation link, wait for completion, populate and verify.
- **GitHub read only:** Provide verified manual files and instructions; report remote writes unverified.
- **No GitHub access:** Provide direct setup guidance; explain that persistence and installation cannot be verified.

## Settings and acceptance tests
Use [settings/PROTOCOL.md](settings/PROTOCOL.md) for settings and migrations. Run and report [tests/ACCEPTANCE.md](tests/ACCEPTANCE.md), distinguishing GitHub-verified checks from fresh-chat and UI tests requiring user participation.

## Public release channel
Every installation must include the direct public update entry point: https://github.com/marcjrg/second-brain/blob/main/updates/RELEASES.md and machine-readable manifest: https://github.com/marcjrg/second-brain/blob/main/updates/MANIFEST.json . On explicit update requests, follow https://github.com/marcjrg/second-brain/blob/main/updates/PROTOCOL.md . Add the compact line `Second Brain updates: https://github.com/marcjrg/second-brain/blob/main/updates/RELEASES.md (check when I ask; preserve my private workspace).` to the generated bootstrap. Public updates do not require copying templates over existing private files. Show new features and compatibility; never promise unsolicited alerts without an actual monitor.

## Version check during setup and use
Follow [updates/PROTOCOL.md](updates/PROTOCOL.md) to compare the public release manifest with private `config/installation.yaml` and `config/preferences.yaml`. During installation, perform this check once files are accessible. During normal use, check on first framework-relevant access when Always On is active, or on explicit activation when On Demand is selected; explicit update requests always check. Do not delay ordinary factual answers for GitHub. Compatible public updates require no private data replacement; migrations and private version metadata changes require preview and approval. If inaccessible, report unverified status rather than assuming versions match.

## Recovery and update behavior
Rerunning this installer must detect existing configuration, compare versions, preserve user data, and ask before breaking changes. A user sending `!` or `?` is **not** authorizing installation, repository mutation or an upgrade.

## Completion criteria
The user has a verified private workspace with readable installed configuration, an accessible framework reference, a verified direct private configuration file and path, a recorded activation preference (Always On or On Demand), a truthful custom-instructions setup status, and a clear introduction to natural-language commands, shortcuts and available Life Management track. Never claim unsupported features are working.
