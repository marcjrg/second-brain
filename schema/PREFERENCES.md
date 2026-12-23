# Personal preferences schema v1.0

Canonical private path: `config/preferences.yaml`. The private repository URL and exact configuration file URL must be verified and placed directly in the generated custom-instructions bootstrap.

Required keys and allowed values:
- `schema_version`: `"1.0"`
- `activation.mode`: `always_on` or `on_demand`
- `communication.default_mode`: `collaborative_instructor`, `concise`, `skeptical`
- `proactivity.level`: `quiet`, `balanced`, `proactive`, `extreme_accountability`
- `knowledge.saving_policy`: `suggest_and_approve` or `manual_only`
- `primary_uses`: unique subset of `projects`, `learning`, `knowledge`, `productivity`, `life_management`
- `interface.preferred_control`: `natural_conversation` (new default); the legacy `compact_second_brain` value remains readable but no footer is generated.

Defaults: always_on, collaborative_instructor, balanced, suggest_and_approve, empty primary_uses, natural_conversation. Collaborative is the automatic new-install communication default and is not a questionnaire choice. Preserve existing explicitly selected styles. Other defaults are suggestions, not inferred user selections. Reject unknown enum values and unsupported schema major versions; preserve unknown fields on edits for forward compatibility and flag them for review. Never treat configuration as permission to save without explicit approval.

Bootstrap and private configuration conflicts: report the discrepancy and offer a synchronized update; never silently overwrite either. Changing activation requires an updated bootstrap snippet for the user to apply. Platform instructions outrank repository content.

Optional `life_management` settings are stored in the private workspace: selected profile (`standard_chat`, `proactive_assistant`, `not_configured`), enabled domains, timezone, review times, notification intensity, quiet periods and per-integration verification status. See [Life Management](../modules/life-management/README.md). Omission means not configured; no permission is inferred. Existing v1.0 records remain compatible; propose removal of old launcher instructions without automatically editing personal configuration.

The questionnaire may additionally record optional user-approved setup state, routine/review time zone, chosen setup-reminder ID and stop condition, project review cadence, notification windows and channel, task widget limit, scope/approval boundaries, and per-stage capability status. These are optional private fields; no unverified service is activated from their existence. See [questionnaire](../onboarding/QUESTIONNAIRE.md).

`extreme_accountability` is the opt-in intensive initiative profile (not a communication personality). It requires verified event/scheduling capabilities and explicitly approved active windows, cadence, quiet/break rules, intensity caps, and stop conditions. Without those settings it is a requested preference only; use manual or ordinary assistance until configured. No device-level surveillance is implied.

The short-lived `helicopter` label from release 1.4.6 is a legacy alias for `extreme_accountability`; do not change an installed setting without approval.

Optional `life_management.daily_preparation` may store the approved wake-time/range, chosen local prep time, timezone, silent-delivery setting, routine ID and verification state. Default proposed prep time is about two hours before earliest wake; user may adjust. No actual scheduling is implied by a record.
