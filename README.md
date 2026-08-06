# Codex Control Tower

[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)

> Give parallel Codex work a clear plan, clear owners, and a reliable finish.

![How Codex Control Tower helps](skills/codex-control-tower/assets/control-tower-benefits.svg)

`codex-control-tower` helps you guide independent Codex Desktop tasks as one calm, purposeful wave. It moves bounded work to lower-cost execution tasks when that saves controller attention or cost, runs independent work together when useful, and makes sure the result is reviewed and closed out.

Current release: `1.6.0` · [MIT License](LICENSE)

## Why this exists

As models become more capable, context and attention become the practical constraints. Long-running work can overload one conversation; frequent context compression can also lose earlier standards, decisions, and project knowledge.

Codex Control Tower is a pragmatic bridge for that reality: one controller directs focused, independent tasks; it then reviews their outcomes, returns incomplete work for correction, and closes tasks only after acceptance. This keeps a larger project moving without asking one conversation to hold every detail at once.

It is not a permanent answer. As models gain longer contexts without losing quality, this skill should become less necessary—and that would be progress. We hope that day arrives soon.

## How it protects continuity

- **Start with a Context Brief.** The tower records only the goal, stable facts, decisions, non-goals, and acceptance bar for the current wave.
- **Accept with a Capsule.** Each accepted task leaves a four-line record of the change, proof, one fact worth retaining, and its next step.
- **Recover without replaying everything.** After compression or a controller change, resume from the brief, open task states, decisions, and recent accepted capsules—not from a pile of full transcripts.
- **Transfer less, retain more.** Handoffs use fixed fields for facts, decisions, evidence, next action, blockers, and questions—so detail stays precise without carrying narrative history.
- **Spend context where it matters.** A simple continuation targets 240 tokens, a normal engineering handoff 400, and a dependency-heavy one can use up to 600—only when every line changes the next decision.

## Why people use it

- **Spend expensive attention deliberately.** It keeps decisions and acceptance in the tower, while moving bounded execution to lower-cost tasks when the total economics work.
- **Keep every task clear.** Each task receives one outcome, one owner, and one next step.
- **Do not lose live work.** A lightweight task tree scans every active leaf; a dependency-aware review queue makes completed work visible in the right order.
- **Finish with confidence.** Work is reviewed, corrected when needed, and closed out only after a clear decision.
- **Keep blockers visible.** A blocked task stays open while the tower asks the user for a bounded decision; it is never silently treated as a failed finish.
- **Turn findings into fixes.** Unless the user explicitly asks for a report, an investigation continues through a bounded remedy and proof—not just a diagnosis.

## See the task tree

```text
Wave: Improve checkout
├─ Storefront review
│  ├─ A — visual audit                 reviewing
│  └─ B — checkout flow                ready for review
├─ Payments service
│  └─ C — API correction               in progress
└─ Launch research
   ├─ D — policy scan                  in progress
   └─ E — competitor notes             planned

Review queue: B → (C after B) → D
```

The tower scans every live leaf, then reviews work that unblocks another task before the rest of the queue. New activity on C does not make B disappear.

## Is it for you?

| Use it when | Keep work in one conversation when |
| --- | --- |
| You have one or more bounded outcomes that can move outside the tower; two or more can overlap. | The work shares one decision, one file area, or needs frequent back-and-forth. |
| You want a visible owner and a clear finish for each task. | The change is small, urgent, or faster to complete directly. |
| You need to coordinate a longer piece of work without losing the thread. | Parallel coordination would cost more time than it saves. |

## Get started

Ask Codex:

```text
Install the `skills/codex-control-tower` skill from https://github.com/Hiroshi7296/codex-control-tower into my Codex skills directory. This repository also bundles `skills/handoff` as an optional dependency: first check whether `<skills-root>/handoff/SKILL.md` already exists, preserve it if it does, and only install the bundled copy when it is absent. Finally, verify that `<skills-root>/codex-control-tower/SKILL.md` and `<skills-root>/handoff/SKILL.md` each have exactly one usable copy, and report the installed paths and verification result.
```

### Repository layout

```text
skills/
  codex-control-tower/  # this product's skill
  handoff/              # optional bundled dependency
```

<details>
<summary>Manual installation</summary>

```bash
git clone https://github.com/Hiroshi7296/codex-control-tower.git
cd codex-control-tower
./scripts/install.sh --skills-root "<your Codex skills directory>"
```

The installer never replaces an existing `handoff`. It also refuses to replace an existing Control Tower installation unless you explicitly pass `--force`.
</details>

## What a wave feels like

1. **Decide** — Keep irreducible decisions in the tower; delegate bounded execution when it reduces total cost or attention.
2. **Direct** — Give each task a focused outcome and a clear owner.
3. **Finish** — Review the result, handle any correction in place, then close the wave with confidence.

See [three short examples](examples/) for an approved wave, a decision to stay serial, and a focused rework loop.

## Works responsibly

- Designed for Codex Desktop task coordination and portable across projects.
- Checks the capabilities available in the current Codex environment before acting.
- If automatic coordination is unavailable, it says so clearly instead of pretending to create or monitor tasks.
- `handoff` is used only when a later task truly needs earlier context; it keeps the handoff concise and redacted.

## For contributors

English is the canonical README. Please keep the Chinese and Japanese versions aligned when user-facing language changes, and run:

```bash
node scripts/validate-package.mjs
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the full contribution guide and [SECURITY.md](SECURITY.md) for private vulnerability reporting.

## Attribution

The optional bundled [`handoff`](skills/handoff/SKILL.md) is adapted from Matt Pocock's [handoff skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) in [mattpocock/skills](https://github.com/mattpocock/skills). Thank you to [Matt Pocock](https://github.com/mattpocock) for the original compact-handoff design. Its MIT notice is preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
