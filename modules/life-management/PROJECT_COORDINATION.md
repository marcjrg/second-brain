# Project Mode + Life Management — one coordinated workflow

Life Management is the portfolio and time-management layer; Project Mode is the problem-solving and execution layer. They are complementary and can operate together, including non-code projects. Neither requires a proactive assistant, though a verified one can run authorized background reviews.

## The closed loop

1. **Register:** When a person wants to manage an ongoing project through Life Management, identify the canonical private project charter/progress record or establish one with approval. Define objective, owner, outcome/acceptance, milestone, dependencies, current state and next useful action. Discover existing records rather than recreating them or inferring completion from old conversations.
2. **Prioritize:** Compare active projects with confirmed deadlines, real-life obligations, ongoing work and capacity. Agree a manageable next action and schedule only the necessary focus blocks or milestone reminders. Use the user's chosen daily/weekly cadence. Project candidates need confirmation before becoming commitments.
3. **Execute in Project Mode:** Frame the problem, gather evidence, plan, take authorized steps, validate results, isolate blockers and document decisions. For software only in verified Codex, follow [Codex activation](../../integrations/codex/ACTIVATION.md); otherwise standard Project Mode. Use the existing [Project Mode framework](https://github.com/marcjrg/project-mode-framework). Never create a new chat or assume access to a different conversation unless explicitly supported and requested. Task owner and execution authorization remain separate from the coordinator.
4. **Follow through:** Life Management reads verified progress, offers the next meaningful action, reserves time, asks about blockers or re-scopes rather than letting work stagnate. A proactive assistant may monitor actual active tasks/projects or milestones using supported event/scheduled reads and approved cadence. A normal chat does this at the next interaction; no guarantee of automatic wake.
5. **Reconcile and close:** Carry back actual results, evidence, blocker, next action and review time. Confirm the project's definition of done and current state before marking complete. Archive expired status controls without destroying commitments. On pause, preserve project state and stop active reminders; resume only on current authorization/context.

When a project benefits from a different approach, offer Collaborative, Concise/Direct or Skeptical as optional communication styles, explaining the practical differences. Default to Collaborative and preserve existing style choices; changing style is not required to enter Project Mode and never authorizes additional actions.

## Shared private contract

Use existing project records wherever possible; an optional coordination index holds pointers, not copies of project documents.

```yaml
project_id: example-project
canonical_charter: projects/example/PROJECT.md
canonical_progress: projects/example/PROGRESS.md
owner: user
coordination_status: candidate # candidate | active | waiting | paused | complete
goal: Example outcome
milestone: null
next_action: null
blocker: null
review_cadence: weekly
next_review: null
last_verified_at: null
source_revision: null
approved_commitment_id: null
```

- Life Management owns the schedule, user-facing priority/status and approved commitment pointer. Project Mode owns implementation or study artifacts, verified progress and completion evidence. Re-read fresh state with guarded IDs and revision before mutation; never overwrite another module's decisions.
- Register projects at a review or explicit request. A registered project is not proof of priority, authorization, available time or progress; a candidate has no automatic work block/reminder.
- Handoffs carry a bounded assignment/result, canonical source reference, current milestone, blocker and next action, plus whether user approval is required. No sensitive records in Slack or public docs.
- Separate project **execution** from a reminder to work on a project. A scheduled check may read and reconcile approved state, not autonomously launch agents, make commits, spend money or message third parties absent clear authorization. Use actual verified running task status; don't simulate a background agent.
- For an active focus session, use the same compact task interface and receipt-backed notification policy as chores: first-person start, actual progress, stuck/pivot, break, completion, end; update panel first, respect responses and breaks. Do not poll or notify continuously when no benefit exists.
- Daily review proposes relevant project actions and time alongside personal responsibilities. Weekly review audits goals, stalled work, milestone deadlines, dependencies and schedule; ask whether to continue, shrink, pause or stop. Monthly/quarterly objectives inform priorities. Do not add more reminder timers if an existing review will cover the decision.

## Verification

Test a synthetic project entry that moves from candidate to approved focus block to reported progress and blocker, then resume and record verified completion. Test changed calendar availability, paused project, stale or conflicting revision, duplicate event and missing tool. No live background work until actual scheduler/receiver and project access are validated. The [Life Management acceptance checklist](ACCEPTANCE.md) covers the supporting tools.
