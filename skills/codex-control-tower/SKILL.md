---
name: codex-control-tower
description: Coordinate independent Codex Desktop tasks when delegation reduces controller attention cost or safely speeds completion. Use when the user asks to start parallel tasks, 开启并行任务, 多会话协作, 並列タスクを開始, 複数セッションで協業, タスク wave を管理, タスクを監視, manage a task wave, monitor tasks, or close a task lifecycle.
metadata:
  version: 1.6.0
---

# Codex Control Tower

Use independent Codex tasks for **context isolation with a net controller-attention, cost, or time gain**. The controller is the tower: it decides what to retain, what to delegate, which execution tasks can run together, reviews results, directs rework, integrates accepted work, and reclaims task resources. An execution task owns one bounded slice only.

## Cost-weighted delegation gate — mandatory before dispatch

Do not create tasks merely because the user asks for parallelism. First determine whether moving bounded work out of the controller reduces total cost or controller attention without weakening safety or proof.

Delegation is justified only when all of these are true:

1. At least one meaningful slice can proceed outside the controller for a useful interval.
2. Each slice has a bounded outcome and an exclusive write/system boundary.
3. Expected delegation gain is positive: controller attention/cost avoided is greater than execution cost plus controller dispatch, review, and integration cost. When rates are unknown, compare the relative attention and elapsed-time cost conservatively.
4. Shared-state risk is controlled: no two tasks own the same file, route shell, migration, deployment, user session, browser, or external side effect.

Use `worker-first` for one justified slice. Use `parallel` only when two or more justified slices can overlap without a dependency. Time saved by overlap is an additional benefit, not the only reason to delegate.

If any condition fails, tell the user briefly why delegation would cost more than it returns, keep the work serial in the controller, and do not create a ledger or worker task. A request for parallelism is a request to use the best execution route, not permission to force a split.

Completion: either the controller records the concrete expected delegation gain and route, or it tells the user why it will proceed serially.

## Map the wave

Before opening a task, create a controller-owned task map with every proposed slice:

| Group | Task | Route | Delivery | Outcome | Exclusive files/systems | Dependency | Verification | Browser / side-effect owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `<group-id>` | `<task-id>` | `<worker-first | parallel>` | `<diagnose-only | diagnose-and-fix | change | review>` | `<measurable result>` | `<explicit boundary>` | `<accepted prerequisite>` | `<focused proof>` | `<controller / isolated fixture>` |

Keep coupled edits, hot files, migrations, deploys, user/product decisions, integration, and final acceptance in the controller. Browser control and authenticated/shared-data actions have one explicit owner; default them to the controller. A task without an exclusive boundary remains serial or is merged into its owner task.

Completion: every dispatched task has a non-overlapping ownership boundary, a dependency status, and one controller-designated browser/side-effect owner.

## Diagnosis delivery gate

For a bug, incident, or “investigate a problem” request, choose delivery explicitly:

- Use `diagnose-only` only when the user explicitly requests a root-cause report, recommendation, or investigation result.
- Use `diagnose-and-fix` when the user asks to solve, fix, handle, or investigate a problem without limiting the request to a report. Cause evidence is an intermediate result; the task continues to a bounded remedy and its verification.
- When a remedy crosses the task boundary or needs a product/shared-risk decision, keep the diagnostic task `blocked` or `running`; the tower creates one linked remedy task with the diagnosis as its dependency. Do not accept or archive the diagnosis as a delivered solution.

Completion: every diagnostic task has an explicit delivery mode; a `diagnose-and-fix` task has either verified remediation or an open, controller-owned remedy path.

## Precision writing contract

Use compact, literal language in every task prompt, ledger entry, decision, and handoff:

- Write one observable claim per line: **subject → state/action → object**. Use exact paths, IDs, commits, checks, or URLs instead of narrative history.
- Keep **Fact**, **Decision**, and **Question** separate. A Fact has an evidence pointer; a Decision names its owner and effect; a Question names the task it blocks.
- Replace evaluative words such as “clean”, “ready”, or “better” with a completion test or observable result.
- State one next owner, one next action, and one acceptance test. Omit an optional field that carries no decision-relevant information; use `none` only for a required field with no value.
- Preserve detail through pointers, not repetition. A referenced artifact is the detail; the transfer record states why the receiver needs it.

Completion: every controller-written transfer can be acted on without resolving a pronoun, an undefined status, or an unbounded adjective.

## Model roles and effort budget

Use model capacity according to ownership, not as a blanket quality setting:

- **Controller / tower:** default to `gpt-5.6-sol` with `high` effort. The controller owns the efficiency gate, task-map design, shared-risk decisions, acceptance, integration, and final user communication.
- **Execution task:** default to `gpt-5.6-terra` with `medium` effort. Use `high` only when the bounded slice has genuine cross-module reasoning, a difficult diagnosis, or a focused rework request that needs it. Prefer this lower-cost execution route whenever the delegation gate passes.
- **Do not assign `xhigh` or higher effort to an ordinary execution slice by default.** More deliberation does not improve a bounded task automatically; it can repeat discovery and verification already owned by the controller, increase tail latency, and erase the expected parallel gain.

If a recommended model or effort is unavailable, preserve the role split rather than treating a larger effort setting as a substitute. Escalate a task to the controller rather than increasing its effort when it discovers a shared ownership conflict, an unresolved product decision, a permission/data-loss/deployment risk, or proof that would broaden its assigned boundary. Record the chosen model, effort, and any known controller:worker cost assumption in the task map or ledger `Mode` field. A ratio such as `10:1` is a local assumption, never a universal claim.

Completion: every dispatched writing task has a role-appropriate model/effort budget and a clear escalation condition.

## Verify capabilities and resolve the ledger root

1. Inspect the current task-control tools. Prefer the tools in [thread-capabilities.md](references/thread-capabilities.md); a tool absent from this turn is unavailable. If the required task lifecycle controls are unavailable, state that automatic orchestration is unsupported in this environment, do not simulate task creation or monitoring, and offer only a serial plan or a manual checklist.
2. For repository work, call `codex_app__list_projects`. Use a worktree for each concurrent writing task unless the user explicitly asks for a shared checkout.
3. Resolve the ledger root once, in this order:
   1. `CODEX_THREAD_LEDGER_ROOT`, when it is set to an absolute host-local directory.
   2. For a Git project, resolve `git rev-parse --git-common-dir` to an absolute path, then append `codex-control-tower/ledgers`. This is shared by that repository's local worktrees and stays outside the worktree and Git history.
   3. The operating system temporary directory, followed by `codex-control-tower/ledgers`, for projectless work or when Git common-dir cannot be resolved.
4. Create one temporary ledger at `<ledger-root>/<wave-id>/ledger.md`, where `<wave-id>` is `YYYYMMDD-short-topic`. Never default to `<project>/.codex/`: separate worktrees need not share that directory.

Use this ledger structure:

```md
# Codex task wave: <wave-id>

Controller: <task id/title>
Goal: <one sentence>
Cost assumption: <controller:worker ratio | unknown>
Expected delegation gain: <controller work avoided; execution + dispatch/review cost; overlap benefit if any>
Ledger storage: <env override | git common-dir | os temp>
Stop condition: <one sentence>
Created: <ISO timestamp>

## Context brief

- Goal: <verb + object>; done when <check>
- Facts: <F1 observable fact; evidence: path/line | commit | check> (max 3)
- Decisions: <D1 owner chose <choice>; effect: <boundary>> (max 3)
- Boundary: in <allowed scope>; out <excluded scope>
- Acceptance: <proof that completes this wave>
- Question: <owner + exact question>; blocks <task-id> | none

| Group | Task | Task ID | Host | Mode | Scope / exclusive files | Depends on | State | Last checked | Evidence / next controller action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <group-id> | <task-id> | pending | local | read-only / worktree-write | <bounded scope> | none | planned | <ISO timestamp> | <dispatch condition> |

## Active task tree

- `<group-id>` — <one outcome>; state: <derived open | ready | closed>
  - `<task-id>` — `<state>`; next: <controller action>

The flat task table is the only state source. The task tree is a compact coverage view: it groups leaf tasks by outcome, has no independent state, and must contain every non-reclaimed row exactly once. A group is `open` while any leaf is `planned`, `dispatching`, `running`, `rework`, or `blocked`; `ready` when only `ready-for-review` leaves remain; `closed` only when every leaf is `reclaimed`. Do not create a group with one leaf unless it improves review ordering.

## Review queue

- Q<n>: <task-id>; reason: <ready-for-review | unblocks task-id>; queued: <ISO timestamp>

Queue every `ready-for-review` leaf once. Review a ready leaf that unblocks another task first; otherwise review the earliest queued task. Remove an entry only when that leaf returns to `running`/`rework` or receives final disposition.

## Controller decisions / conflicts

- <timestamp> — D<n>: <owner chose <choice>; effect: <task IDs/boundary>>

## User decisions required

- B<n>: task <task-id>; observed: <evidence>; decision: <one exact question>; options: <2–3 bounded choices>; effect if delayed: <what remains blocked>

## Acceptance capsules

### <task-id> — accepted <timestamp>

- Change: <subject changed <artifact>; result: <observable outcome>>
- Proof: <path/line | commit | check and result>
- Fact: <F<n> retained fact; evidence: <pointer> | none
- Next: <owner action>; accept: <test> | none

## Reclaim queue

- [ ] integrate or record no-integration acceptance
- [ ] archive task after final disposition
- [ ] remove clean worktree / branch when applicable
- [ ] delete this ledger after final summary
```

The Context Brief is the compact source of truth for this wave; target **160 tokens or fewer**. Update it only when a controller-verified decision or stable fact changes. The ledger is a short-lived controller index, not a second owner plan. Acceptance Capsules retain only what a later controller needs after a task is accepted; they are not task transcripts. Tasks may read the ledger but never change task state, the Context Brief, dependencies, or another task's row. A Git common-dir ledger is shared only by worktrees on the same host; for cross-host work, the controller's task record is authoritative and messages carry only the minimum delta.

Completion: the ledger shows the cost assumption, expected delegation gain, one row per open task, a complete derived task tree, and no duplicated requirements.

## Prepare a contextual handoff when it earns its cost

Before dispatch, decide whether a slice depends on non-obvious decisions, constraints, evidence, or unresolved questions already present in the controller conversation. If so, invoke the installed `handoff` skill with that task's intended focus. Start from the Context Brief and add only slice-specific context. This package includes a fallback copy at [skills/handoff/SKILL.md](../handoff/SKILL.md), but installation must preserve an existing `handoff` skill rather than duplicate or overwrite it. It creates a compact redacted handoff document in the OS temporary directory; record its path in the task row's `Evidence / next action` cell.

Do not create a handoff document for a simple task whose complete context fits in the initial prompt. A handoff is a selective context bridge, not a transcript or a second ledger. It must reference existing plans, diffs, issues, and evidence rather than duplicate them.

Completion: each dispatched task has either a task-specific handoff path or an explicit `initial prompt sufficient` decision.

## Dispatch

For each unblocked row, use `codex_app__create_thread`.

- Use `target.type: "project"` and `target.environment.type: "worktree"` for concurrent repository writes; use `projectless` for an isolated non-repository investigation.
- A `clientThreadId` means setup is still in progress. Do not monitor or message it until a ready `threadId` is returned.
- Set the title immediately: `<wave-id> / <task-id> — <short purpose>`.

Every initial prompt must include:

```text
ROLE: execution task for <wave-id>/<task-id>
GOAL: <one measurable outcome>
DELIVERY: <diagnose-only | diagnose-and-fix | change | review>
SCOPE: <allowed files/systems>; excluded: <explicit exclusions>
OWNERSHIP: exclusive owner of <files/systems>; do not edit hot/shared owners
DEPENDENCIES: <accepted prerequisites and base state>
BROWSER / SIDE EFFECTS: <not allowed | isolated fixture only | explicit owner>
CONTEXT PACK: <handoff path and one-line purpose | initial prompt sufficient>
CONTEXT BRIEF: <the 2–6 bullets relevant to this task; do not paste the full ledger>
VERIFY: <one or two focused checks>
RETURN: ≤120 tokens, one line per field — STATUS: <ready-for-review | blocked>; CHANGE: <artifact + result>; PROOF: <pointer + result>; NEXT: <owner action + acceptance>; ASK: <exact upstream question + 2–3 bounded options | none>
HANDOFF: Stop at ready-for-review. Preserve the assigned scope and wait for controller review.
LEDGER: Read-only reference at <path>, if reachable on this host.
```

Record ready task ID, host ID, mode, exact checkout/base state, and `running` in the ledger. Pin only the controller and tasks needing sustained user visibility.

Completion: all dispatched tasks have a ready task ID, explicit ownership, and a ledger state of `running`.

## Pull progress: coverage scan, then focused review

Keep **4–8 live leaves** (`dispatching`, `running`, `ready-for-review`, `rework`, or `blocked`) when justified work exists. Keep excess independent slices `planned`; dispatch the next eligible leaf after a live leaf receives final disposition or needs no controller attention. This bounds monitoring cost while preserving cheap execution parallelism.

For each controller cycle, including after a task event and before replying that a wave is complete:

1. Use one `codex_app__wait_threads` call for up to eight live tasks with current cursors. Use `timeoutMs: 0` for a snapshot; otherwise use a bounded wait. Retain returned cursors.
2. Run a coverage scan over **every non-reclaimed table row**, not only the task that emitted an event. For each leaf, retain its cursor, confirm its lifecycle state, set `Last checked`, and name its next controller action. Read a task with `codex_app__read_thread` only when its cursor changed, it needs attention, its recorded state/action is stale, or it is next in the review queue; use a small `turnLimit` and bounded output.
3. Derive the Active task tree from those rows. Every live leaf must appear once. A parent group cannot close while a leaf is live; a wave cannot close while any group is `open` or `ready`.
4. Queue each newly `ready-for-review` leaf. Review the queue in dependency-unblocking order, then FIFO. Do not let a newly arrived event skip an older ready leaf unless it unblocks a dependency.
5. Update the ledger with controller-verified facts only. Valid lifecycle states are: `planned → dispatching → running → ready-for-review → rework → ready-for-review → accepted → integrated → archived → reclaimed`; `blocked` is an active, non-terminal state and requires one `B<n>` entry in `User decisions required`.
6. Use `codex_app__send_message_to_thread` only for a targeted clarification, one consolidated `R1` rework request, acceptance disposition, or stop request. It sends a new prompt; it cannot insert into historical turns.

Completion: every non-reclaimed task has a current cursor, state, last-checked timestamp, and actionable controller next step; the tree and review queue match the flat table.

## Escalate blockers before any closure

When a task returns `blocked`, the tower must verify the evidence, write its `B<n>` ledger entry, and ask the user for the recorded decision. Keep the task active, its worktree intact, and its context available while awaiting the answer.

The request must offer only bounded next routes: resume the same task with a decision, create one linked remedy task, narrow or change scope, or explicitly stop and archive. Do not mark a blocked task `accepted`, `integrated`, `archived`, or `reclaimed` without a controller acceptance after the blocker is resolved, or an explicit user stop decision.

Completion: every blocked task has a visible user decision request and no blocked task is treated as terminal.

## Recover after compression or a controller change

1. Locate the active ledger and read its Context Brief, open rows, Controller decisions / conflicts, and the newest Acceptance Capsules. Do not reconstruct project truth from full task transcripts.
2. State a short recovery snapshot: stable facts, active tasks and their next owners, accepted changes not yet integrated, and exact unknowns. Mark any disagreement as `blocked`; do not guess.
3. Resume monitoring, dispatch, or review only after the snapshot matches the current evidence. Give a task a fresh handoff only when its existing context pack is no longer sufficient.

Completion: the controller can name the current goal, non-goals, accepted facts, open task states, and unresolved questions without reopening unrelated task history.

## Review, rework, acceptance, and reclamation

1. The controller reviews a `ready-for-review` task before acceptance: inspect the bounded diff/evidence and rerun the one check most likely to falsify the result. A `diagnose-only` task needs cause evidence and its requested report; a `diagnose-and-fix` task needs cause evidence, a bounded remedy, and passed remediation proof. Cause evidence alone is not accepted delivery for `diagnose-and-fix`.
2. If the task needs correction, update its row to `rework` and send one complete `R1` to the same task: `EXPECTED: <acceptance test>; OBSERVED: <evidence>; ACTION: <bounded correction>; RETURN: <focused proof>`. Keep its title, ledger row, worktree, and ownership; the task returns to `ready-for-review` only after focused proof. Do not create a replacement task for ordinary rework.
3. Only the controller may mark `accepted`. Acceptance means the task result passed its promised proof; it does not yet mean the task is reclaimable. Immediately add one four-line Acceptance Capsule to the ledger; omit anything a later controller does not need.
4. Integrate accepted code in the controller's authorized surface, or explicitly record `no-integration` for a read-only task. Mark `integrated` only after that boundary is complete.
5. Send the final disposition, archive with `codex_app__set_thread_archived`, unpin if appropriate, and remove a clean worktree/branch only after integration/no-integration is recorded. A blocked task receives no final disposition until the user resolves its `B<n>` decision; preserve its worktree and task context. Preserve dirty or unintegrated work and keep the task ledger row `blocked` or `rework`.

Use `codex_app__fork_thread` only when completed history is valuable for a genuinely separate objective; forks exclude active unfinished turns. Use `codex_app__handoff_thread` only to relocate a task/Git state; it interrupts a running task and must be tracked with `codex_app__get_handoff_status`. There is no exposed force-close operation: ask a task to stop with a follow-up prompt; archiving is housekeeping, not cancellation.

Completion: no task is archived or reclaimed before controller acceptance plus integration/no-integration disposition, or an explicit user stop decision; every rework stays attached to its original task identity.

## Close the wave

After every row is `reclaimed` and every task group is `closed`, summarize to the user: the efficiency gain achieved, accepted outcomes, direct proof, rework history, cleanup, and the small set of Acceptance Capsules worth carrying into the next wave. If the project has a canonical project record, copy only those carry-forward capsules there; otherwise keep them in the durable final summary. Delete only the resolved `<ledger-root>/<wave-id>/` directory after this summary is durable in the controller task. A `blocked` row prevents wave closure and ledger deletion until the user resolves its recorded decision.

Completion: no live task lacks a disposition, no accepted task has premature cleanup, and the ledger is deleted only after every row is reclaimed.
