# Codex Control Tower

[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)

> 让并行的 Codex 工作拥有清晰计划、清晰负责人和可靠收尾。

![Codex Control Tower 如何帮助你](skills/codex-control-tower/assets/control-tower-benefits.svg)

`codex-control-tower` 帮你把独立的 Codex Desktop 任务组织为一个平静、有目的的工作波次。它会在节省塔台注意力或成本时，把边界明确的工作交给更低成本的执行会话；需要时再让独立工作并行，并确保结果经过复核与清晰收尾。

当前版本：`1.6.0` · [MIT License](LICENSE)

## 为什么有这个项目

随着模型能力越来越强，上下文和注意力正在成为实际的制约。长周期工作会让单个会话承载过多信息；频繁的上下文压缩也可能遗忘此前的规范、决策和项目知识。

Codex Control Tower 是应对这一现实的务实过渡方案：由一个塔台会话指挥聚焦且相互独立的任务；随后统一验收结果，未完成的工作返还原任务修正，只有验收通过才回收会话。它让大型项目可以持续推进，而不要求一个会话同时记住所有细节。

这不是永久答案。当模型能够拥有更长、且不损失质量的上下文时，这个技能应该会越来越不必要——那将是进步。我们希望那一天早日到来。

## 它如何保持连续性

- **先建立 Context Brief。** 塔台只记录当前波次的目标、稳定事实、已确认决策、非目标和验收标准。
- **验收后留下 Capsule。** 每个验收任务只留下四行：做了什么、证据、一条值得保留的事实、以及下一步。
- **无需重放全部历史即可恢复。** 压缩上下文或更换塔台后，从简报、开放任务状态、决策和最近验收胶囊恢复，而不是重新阅读大量完整记录。
- **少传递，保留更多。** 交接使用事实、决策、证据、下一动作、阻塞项和问题等固定字段；细节保持精确，而不携带叙事式历史。
- **把上下文花在要紧处。** 简单续接目标为 240 tokens，常规工程交接为 400，多依赖交接最多可用 600；前提是每一行都会改变下一步决策。

## 为什么使用它

- **把昂贵注意力用在关键处。** 塔台保留决策与验收；当总成本划算时，把边界明确的执行交给更低成本的会话。
- **让每个任务清楚。** 每个任务只有一个结果、一位负责人和一个明确下一步。
- **不遗漏进行中的工作。** 轻量任务树扫描每个活跃叶子任务；依赖感知的验收队列按正确顺序呈现已完成工作。
- **有把握地收尾。** 结果会被复核；需要修正时在原任务中完成；只有明确决策后才结束。
- **让阻断保持可见。** 遇到阻断时，塔台会向用户提出有边界的决策请求，并保持任务开放；绝不会静默地把它当作失败收口。
- **让发现变成修复。** 除非用户明确只要报告，否则排查会继续完成边界内修复和验证，而不是止于诊断结论。

## 看看任务树如何工作

```text
工作波次：改善结账体验
├─ 店面审查
│  ├─ A — 视觉审计                     验收中
│  └─ B — 结账流程                     等待验收
├─ 支付服务
│  └─ C — API 修正                     进行中
└─ 上线调研
   ├─ D — 政策排查                     进行中
   └─ E — 竞品记录                     已规划

验收队列：B →（B 通过后处理 C）→ D
```

塔台先扫描每个活跃叶子任务，再优先验收能解除其他任务依赖的工作。C 有新进展时，B 也不会被遗漏。

## 适合你吗？

| 适合使用的情况 | 更适合在一个会话中完成的情况 |
| --- | --- |
| 有一个或更多可脱离塔台推进的边界明确结果；其中两个或更多可重叠推进。 | 工作共享一个决策、一个文件范围，或需要频繁来回沟通。 |
| 希望每个任务都有可见负责人和明确结局。 | 改动很小、很紧急，或直接完成更快。 |
| 需要协调较长的工作，又不想丢失主线。 | 并行协调的成本高于节省的时间。 |

## 快速开始

把以下内容交给 Codex：

```text
请从 https://github.com/Hiroshi7296/codex-control-tower 的 `skills/codex-control-tower` 安装主技能到我的 Codex skills 目录。仓库同时附带可选依赖 `skills/handoff`：先检查 `<skills-root>/handoff/SKILL.md` 是否已存在；若存在则保留，不重复安装、覆盖或改名；只有不存在时才安装仓库内附带的版本。最后验证 `<skills-root>/codex-control-tower/SKILL.md` 与 `<skills-root>/handoff/SKILL.md` 各只有一个可用副本，并报告实际安装路径与验证结果。
```

### 仓库结构

```text
skills/
  codex-control-tower/  # 本产品的主技能
  handoff/              # 可选的附带依赖
```

<details>
<summary>手动安装</summary>

```bash
git clone https://github.com/Hiroshi7296/codex-control-tower.git
cd codex-control-tower
./scripts/install.sh --skills-root "<你的 Codex skills 目录>"
```

安装器绝不覆盖已有的 `handoff`；若已有 Control Tower，只有明确传入 `--force` 才会替换。
</details>

## 一个工作波次如何推进

1. **判断**：将不可替代的决策留在塔台；当总成本或注意力收益为正时下放边界明确的执行。
2. **引导**：为每个任务给出聚焦结果和明确负责人。
3. **完成**：复核结果、在原任务中处理修正，然后有把握地结束这次工作。

可查看 [三个简短示例](examples/)：一次批准并行、一次保持串行，以及一次聚焦返工。

## 负责任地工作

- 面向 Codex Desktop 任务协作，可跨项目使用。
- 行动前检查当前 Codex 环境实际提供的能力。
- 自动协作不可用时，会明确说明，而不是假装创建或监控任务。
- 仅在后续任务真正需要前文上下文时使用 `handoff`，并保持内容简洁、脱敏。

## 贡献

英文 README 是规范源。修改面向用户的语言时，请同步维护中文和日文版本，并运行：

```bash
node scripts/validate-package.mjs
```

完整规则见 [CONTRIBUTING.md](CONTRIBUTING.md)，私密漏洞报告见 [SECURITY.md](SECURITY.md)。

## 致谢

可选附带的 [`handoff`](skills/handoff/SKILL.md) 基于 Matt Pocock 在 [mattpocock/skills](https://github.com/mattpocock/skills) 中的 [handoff skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) 改编。感谢 [Matt Pocock](https://github.com/mattpocock) 提供原始的紧凑交接设计；其 MIT notice 保存在 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
