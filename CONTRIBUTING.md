# Contributing

Thank you for helping make parallel Codex work easier to trust.

## Good contributions

- Make the user promise clearer: when to coordinate, when to stay serial, and how work reaches a reliable finish.
- Keep the skill portable. Do not add machine paths, account-specific setup, private project assumptions, or unverified runtime claims.
- Prefer a smaller, clearer rule over another framework layer.
- Keep the three README languages aligned. English is the canonical source when wording differs.

## Before opening a pull request

1. Keep the change focused and explain the user outcome.
2. Run `node scripts/validate-package.mjs`.
3. If you change user-facing wording, update English, Chinese, and Japanese README files together.
4. If you change the bundled `handoff`, preserve the upstream attribution and notice.

## Scope boundaries

This project coordinates Codex Desktop task waves. It should not claim automatic support for an unavailable runtime capability or become a general project-management system.
