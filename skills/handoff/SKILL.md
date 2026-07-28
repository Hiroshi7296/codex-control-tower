---
name: handoff
description: Use only when the user explicitly asks to create a compact redacted handoff document for a fresh session or agent.
---

# Handoff

Write a compact transfer document so a fresh agent can continue one stated objective. Save it to the operating system's temporary directory, not the current workspace.

## Compact transfer contract

Use this structure. The budget is a compression target, not a reason to drop a necessary boundary or evidence pointer:

- Simple continuation: target **240 tokens or fewer**.
- Normal engineering handoff: target **400 tokens or fewer**.
- Multiple dependencies, blockers, or evidence: up to **600 tokens** when every line changes a downstream decision.

Preserve detail through artifact pointers. Keep `focus`, `boundary`, and `next`; add the other tags only when they change the receiver’s decision.

```xml
<handoff v="1">
  <focus>[objective; done when test]</focus>
  <boundary>in: [allowed]; out: [excluded]</boundary>
  <facts>F1: [observable fact]; evidence: [path/line | commit | check]</facts>
  <decisions>D1: [owner chose choice; effect: scope]</decisions>
  <next>[owner]: [one action]; accept: [test]</next>
  <blocker>[exact missing dependency/permission]; blocks: [objective]</blocker>
  <ask>[one upstream question]</ask>
  <skills>[suggested skills]</skills>
</handoff>
```

Write one claim per line. Keep facts, decisions, and questions separate. Replace vague status words with an observable result or acceptance test. Include only information that changes the next agent’s decision; reference existing artifacts rather than retelling them. Do not include hidden reasoning.

Do not duplicate content already captured in other artifacts such as specs, plans, ADRs, issues, commits, or diffs. Reference those artifacts by path or URL instead.

Redact sensitive information, including API keys, passwords, and personally identifiable information.

If the user supplies an intended next-session focus, tailor the document to that focus.

## Attribution

This is a Codex-compatible adaptation of Matt Pocock's [`handoff` skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff). The upstream work is licensed under MIT; see [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).
