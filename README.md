# Codex Control Tower

[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)

`codex-control-tower` is a Codex-only skill for coordinating independent tasks when parallel work produces a real net speedup. It keeps the controller responsible for ownership boundaries, task lifecycle, final acceptance, integration, and cleanup.

Current release: `1.0.0`.

## Contents

- [`SKILL.md`](SKILL.md) — the model-invoked controller skill.
- [`handoff/SKILL.md`](handoff/SKILL.md) — an explicitly invoked fallback skill for compact handoff documents; install it only when `handoff` is absent.
- [`references/thread-capabilities.md`](references/thread-capabilities.md) — runtime capability boundaries to recheck before operating a task wave.

## Install

Install `codex-control-tower` into the Codex skills root. Before installing the bundled `handoff` fallback, check whether `<skills-root>/handoff/SKILL.md` already exists:

```text
<skills-root>/codex-control-tower/SKILL.md
```

If `handoff` already exists, preserve it and do not copy, rename, or overwrite it. If it is absent, install this package's [`handoff/SKILL.md`](handoff/SKILL.md) as `<skills-root>/handoff/SKILL.md`. The controller resolves the dependency by the installed skill name `handoff`, so either path supplies one copy only.

### Copy-and-paste prompt

Paste the following into a Codex agent:

```text
Install codex-control-tower from https://github.com/Hiroshi7296/codex-control-tower into my Codex skills directory. First check whether handoff/SKILL.md already exists there: if it does, preserve the existing handoff and do not install, overwrite, or rename another copy; if it does not, install the bundled handoff. Finally, verify that codex-control-tower and handoff each have exactly one usable copy, and report the installed paths and verification result.
```

### Behavior

The controller checks whether at least two meaningful, independently owned work slices produce a net speedup. When the condition fails, it keeps the work serial. For an approved wave it records ownership, dependencies, verification, lifecycle state, and the sole browser or shared-side-effect owner in a temporary controller ledger.

Use `handoff` only when a later task needs non-obvious context from the controller conversation. Its output is a compact, redacted temporary document; simple tasks should instead record `initial prompt sufficient`.

## Roles and model budget

| Role | Default model and effort | Responsibility |
| --- | --- | --- |
| Controller / tower | `gpt-5.6-sol` / `high` | Parallelism decision, ownership map, shared-risk handling, acceptance, integration, and final communication. |
| Execution task | `gpt-5.6-terra` / `medium` | One bounded, independently owned outcome with focused proof. |
| Complex execution task | `gpt-5.6-terra` / `high` | Use only for a real cross-module problem, difficult diagnosis, or targeted rework. |

Do not default an execution task to `xhigh` or greater effort. For a bounded slice, it can re-run discovery and verification that the tower already owns, lengthen the tail of a parallel wave, and reduce the expected speedup. Escalate shared-risk or scope-expansion findings back to the tower instead of raising effort automatically.

## Compatibility and limits

- This package targets Codex Desktop task controls. Recheck the active tool list because the runtime is authoritative.
- A handoff cannot insert a message into a completed historical turn.
- Codex exposes no public task deletion or reliable force-close operation.
- `handoff_thread` relocates a task and interrupts a running one; it is not general file migration.
- Cross-host work has no shared local ledger. The controller task remains authoritative.

## Third-party attribution

The bundled [`handoff`](handoff/SKILL.md) skill is adapted from Matt Pocock's [handoff skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) in [mattpocock/skills](https://github.com/mattpocock/skills).

Thank you to [Matt Pocock](https://github.com/mattpocock) for the original compact-handoff design. The upstream source is licensed under the MIT License; its required notice is preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The Codex front matter is adapted for Codex compatibility.

## License

`codex-control-tower` is released under the [MIT License](LICENSE). The bundled `handoff` adaptation is also covered by the upstream MIT notice in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
