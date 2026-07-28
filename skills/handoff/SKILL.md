---
name: handoff
description: Use only when the user explicitly asks to create a compact redacted handoff document for a fresh session or agent.
---

# Handoff

Write a compact transfer document so a fresh agent can continue one stated objective. Save it to the operating system's temporary directory, not the current workspace.

## Compact transfer contract

Use this exact structure. Target **240 tokens or fewer**; preserve detail through artifact pointers.

```xml
<handoff v="1">
  <focus>[objective; done when test]</focus>
  <boundary>in: [allowed]; out: [excluded]</boundary>
  <facts>F1: [observable fact]; evidence: [path/line | commit | check]</facts>
  <decisions>D1: [owner chose choice; effect: scope] | none</decisions>
  <next>[owner]: [one action]; accept: [test]</next>
  <blocker>[exact missing dependency/permission]; blocks: [objective] | none</blocker>
  <ask>[one upstream question] | none</ask>
  <skills>[suggested skills] | none</skills>
</handoff>
```

Write one claim per line. Keep facts, decisions, and questions separate. Replace vague status words with an observable result or acceptance test. Include only information that changes the next agent’s decision; reference existing artifacts rather than retelling them. Do not include hidden reasoning.

Do not duplicate content already captured in other artifacts such as specs, plans, ADRs, issues, commits, or diffs. Reference those artifacts by path or URL instead.

Redact sensitive information, including API keys, passwords, and personally identifiable information.

If the user supplies an intended next-session focus, tailor the document to that focus.

## Attribution

This is a Codex-compatible adaptation of Matt Pocock's [`handoff` skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff). The upstream work is licensed under MIT; see [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).
