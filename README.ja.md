# Codex Control Tower

[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)

`codex-control-tower` は、並列化が実際に正味の速度向上をもたらす場合だけ独立タスクを調整する、Codex 専用の skill です。タワーは所有権境界、タスクのライフサイクル、最終受入、統合、クリーンアップを担当します。

現在のリリース：`1.0.0`。

## 内容

- [`SKILL.md`](SKILL.md)：モデル呼び出し可能なタワー skill。
- [`handoff/SKILL.md`](handoff/SKILL.md)：簡潔な引き継ぎ文書を作る明示呼び出し用 fallback。`handoff` がない場合だけ導入します。
- [`references/thread-capabilities.md`](references/thread-capabilities.md)：タスク wave の開始前に再確認するランタイム機能の境界。

## インストール

`codex-control-tower` を Codex skills ルートに導入します。付属の `handoff` fallback を導入する前に、`<skills-root>/handoff/SKILL.md` がすでに存在するか確認してください。

```text
<skills-root>/codex-control-tower/SKILL.md
```

すでに `handoff` がある場合は、そのまま保持し、コピー、リネーム、上書きをしません。存在しない場合だけ、このパッケージの [`handoff/SKILL.md`](handoff/SKILL.md) を `<skills-root>/handoff/SKILL.md` として導入します。タワーはインストール済み skill 名 `handoff` で依存関係を解決するため、最終的に必要なのは一つのコピーだけです。

### コピーして使えるプロンプト

次を Codex agent に貼り付けてください。

```text
https://github.com/Hiroshi7296/codex-control-tower から codex-control-tower を私の Codex skills ディレクトリへインストールしてください。まず handoff/SKILL.md がすでに存在するか確認し、存在する場合は既存の handoff を保持して、重複インストール、上書き、リネームをしないでください。存在しない場合だけ、リポジトリに含まれる handoff をインストールしてください。最後に codex-control-tower と handoff がそれぞれ一つだけ利用可能であることを確認し、インストール先のパスと検証結果を報告してください。
```

### 動作

タワーは、意味のある独立所有の作業スライスが少なくとも二つあり、正味の速度向上が見込めるかを確認します。条件を満たさない場合は直列で進めます。承認された wave では、所有権、依存関係、検証、ライフサイクル、そして唯一のブラウザまたは共有副作用の担当者を一時的なコントローラー台帳に記録します。

`handoff` は、後続タスクがコントローラー会話内の自明でないコンテキストを必要とする場合だけ使用します。出力は簡潔で機密を伏せた一時文書です。単純なタスクでは `initial prompt sufficient` を記録してください。

## 役割とモデル予算

| 役割 | デフォルトのモデルと effort | 責任 |
| --- | --- | --- |
| コントローラー / タワー | `gpt-5.6-sol` / `high` | 並列化の判断、所有権マップ、共有リスク、受入、統合、最終連絡。 |
| 実行タスク | `gpt-5.6-terra` / `medium` | 境界が明確で独立所有の成果一つと、焦点を絞った検証。 |
| 複雑な実行タスク | `gpt-5.6-terra` / `high` | 実際のクロスモジュール課題、難しい診断、または限定的な手直しの場合のみ。 |

実行タスクに `xhigh` 以上の effort をデフォルトで設定しないでください。境界の明確なスライスでは、タワーがすでに担う調査と検証を繰り返し、並列 wave の末尾を長くして期待される速度向上を失う場合があります。共有リスクやスコープ拡大を発見したら、effort を自動的に上げるのではなくタワーへエスカレーションしてください。

## 互換性と制限

- このパッケージは Codex Desktop のタスク制御を対象にします。実行時のツール一覧が最終的な事実です。
- handoff は完了済みの履歴ターンにメッセージを挿入できません。
- Codex には公開されたタスク削除または信頼できる強制終了 API はありません。
- `handoff_thread` はタスクを移動し、実行中のタスクを中断します。汎用的なファイル移行ではありません。
- ホスト間で共有されるローカル台帳はありません。コントローラーのタスクが正本です。

## サードパーティーの帰属

付属の [`handoff`](handoff/SKILL.md) は、Matt Pocock の [mattpocock/skills](https://github.com/mattpocock/skills) にある [handoff skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) をもとに改変しています。

元のコンパクトな引き継ぎ設計を提供した [Matt Pocock](https://github.com/mattpocock) に感謝します。上流は MIT License であり、必要な notice は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に保存されています。このパッケージでは Codex 互換性のため front matter のみ調整しています。

## ライセンス

`codex-control-tower` は [MIT License](LICENSE) のもとで公開されています。付属の `handoff` 改変版も [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に記載された上流の MIT notice の対象です。
