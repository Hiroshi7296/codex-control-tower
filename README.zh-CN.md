# Codex Control Tower

[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)

`codex-control-tower` 是仅面向 Codex 的 skill：仅当并行确实能带来净提速时，协调多个独立任务。塔台负责所有权边界、任务生命周期、最终验收、集成与清理。

当前版本：`1.0.0`。

## 内容

- [`SKILL.md`](SKILL.md)：可由模型调用的塔台 skill。
- [`handoff/SKILL.md`](handoff/SKILL.md)：用于创建精简交接文档的显式调用 fallback；仅在本机没有 `handoff` 时安装。
- [`references/thread-capabilities.md`](references/thread-capabilities.md)：启动任务波次前应复核的运行时能力边界。

## 安装

将 `codex-control-tower` 安装到 Codex skills 根目录。安装本包附带的 `handoff` 前，先检查 `<skills-root>/handoff/SKILL.md` 是否存在：

```text
<skills-root>/codex-control-tower/SKILL.md
```

若已有 `handoff`，保留现有版本，不复制、改名或覆盖。若不存在，再将本包的 [`handoff/SKILL.md`](handoff/SKILL.md) 安装为 `<skills-root>/handoff/SKILL.md`。塔台按已安装 skill 名称 `handoff` 解析依赖，因此最终只保留一个副本。

### 可直接复制的提示词

将以下内容粘贴给 Codex agent：

```text
请从 https://github.com/Hiroshi7296/codex-control-tower 安装 codex-control-tower 到我的 Codex skills 目录。先检查该目录是否已经存在 handoff/SKILL.md：若存在，保留现有 handoff，不要重复安装、覆盖或改名；若不存在，再安装仓库内附带的 handoff。最后验证 codex-control-tower 与 handoff 各只有一个可用副本，并报告实际安装路径与验证结果。
```

### 工作方式

塔台先判断至少两个有意义、具有独立所有权的工作切片能否产生净提速；若不能，则保持串行。对获准的任务波次，它会在临时账本中记录所有权、依赖、验证、生命周期，以及唯一的浏览器或共享副作用负责人。

仅当后续任务确实需要塔台对话中的非显然上下文时才使用 `handoff`。它输出精简、脱敏的临时文档；简单任务应记录 `initial prompt sufficient`。

## 角色与模型预算

| 角色 | 默认模型与 effort | 职责 |
| --- | --- | --- |
| 主会话 / 塔台 | `gpt-5.6-sol` / `high` | 并行决策、所有权图、共享风险、验收、集成和最终沟通。 |
| 执行会话 | `gpt-5.6-terra` / `medium` | 一个边界明确、独立拥有的结果，并进行聚焦验证。 |
| 复杂执行会话 | `gpt-5.6-terra` / `high` | 仅用于真实跨模块问题、困难诊断或定向返工。 |

执行会话默认不要使用 `xhigh` 或更高 effort。对边界明确的切片，这可能重复塔台已负责的调查和验证，拉长并行波次尾部、降低预期提速。发现共享风险或范围扩大时，应升级给塔台，而不是自动提高 effort。

## 兼容性与限制

- 本包面向 Codex Desktop 的任务控制能力；运行时工具列表才是最终事实。
- handoff 不能向已完成的历史回合插入消息。
- Codex 没有公开的任务删除或可靠强制关闭能力。
- `handoff_thread` 会迁移任务并中断运行任务，不是通用文件迁移。
- 跨主机没有共享的本地账本，塔台任务仍是权威来源。

## 第三方致谢

本包的 [`handoff`](handoff/SKILL.md) 基于 Matt Pocock 在 [mattpocock/skills](https://github.com/mattpocock/skills) 中的 [handoff skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) 改编。

感谢 [Matt Pocock](https://github.com/mattpocock) 提供原始的紧凑交接设计。上游采用 MIT License，其必要 notice 保存在 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；本包仅为 Codex 兼容性调整了 front matter。

## 许可证

`codex-control-tower` 采用 [MIT License](LICENSE) 发布；附带的 `handoff` 改编版本也受 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 中的上游 MIT notice 约束。
