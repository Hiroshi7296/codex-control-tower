# Codex Control Tower

[English](README.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md)

> 並列の Codex 作業に、明確な計画、明確な担当、確かな完了を。

![Codex Control Tower が提供する価値](skills/codex-control-tower/assets/control-tower-benefits.svg)

`codex-control-tower` は、独立した Codex Desktop タスクを落ち着いた目的志向の wave として進めるための skill です。管制塔の注意力やコストを節約できる時は、境界が明確な作業を低コストの実行タスクへ移し、必要に応じて独立作業を並列化し、結果がレビューされ明確に完了することを支えます。

現在のリリース：`1.4.0` · [MIT License](LICENSE)

## このプロジェクトが存在する理由

モデルがより高性能になるほど、実用上の制約はコンテキストと注意力になります。長期の作業では一つの会話に情報が集中しすぎます。また、頻繁なコンテキスト圧縮によって、以前の基準、判断、プロジェクト知識が失われることもあります。

Codex Control Tower は、この現実に対する実用的な橋渡しです。一つの管制塔会話が、焦点を絞った独立タスクを指揮します。その後、結果を一元的にレビューし、未完了の作業は元のタスクへ戻して修正し、受け入れ後にのみタスクを完了します。これにより、一つの会話にすべての詳細を保持させずに、より大きなプロジェクトを前へ進められます。

これは恒久的な答えではありません。モデルが品質を失わずにより長いコンテキストを扱えるようになれば、この skill は不要になっていくはずです。それは進歩であり、その日が早く来ることを願っています。

## 継続性を守る仕組み

- **Context Brief から始めます。** 管制塔は、現在の wave の目標、安定した事実、確定した判断、非目標、受け入れ基準だけを記録します。
- **受け入れ時に Capsule を残します。** 受け入れた各タスクは、変更、証拠、残すべき一つの事実、次の行動だけを四行で残します。
- **すべての履歴を再生せずに復帰します。** 圧縮や管制塔の変更後は、大量の完全な記録を読み直すのではなく、Brief、未完了タスクの状態、判断、最近の受け入れ Capsule から再開します。
- **少なく渡し、多くを保ちます。** handoff は事実、判断、証拠、次の行動、阻害要因、質問を固定フィールドで渡します。物語的な履歴を持ち込まず、詳細を正確に保ちます。
- **重要な所にコンテキストを使います。** 単純な継続は 240 tokens、通常のエンジニアリング handoff は 400、依存関係が多い場合は最大 600 を目安にします。各行が次の判断を変える場合に限ります。

## 使う理由

- **高価な注意力を重要な所に使う。** 判断と受け入れは管制塔に残し、総コストに見合う時は境界が明確な実行を低コストのタスクへ移します。
- **各タスクが明確になる。** 各タスクには一つの成果、一人の担当、一つの次の行動があります。
- **安心して完了できる。** 結果をレビューし、必要な修正は元のタスクで行い、明確な判断の後に wave を閉じます。
- **発見を修正へつなげる。** ユーザーが明示的に報告だけを求めない限り、調査は診断で終わらず、境界内の修正と検証まで続きます。

## 向いている場面

| 使う場面 | 一つの会話で進める場面 |
| --- | --- |
| 管制塔から切り出せる境界が明確な成果が一つ以上あり、そのうち二つ以上は同時に進められる。 | 一つの判断や同じ作業領域を共有し、頻繁な往復が必要。 |
| タスクごとに見える担当と明確な完了を持ちたい。 | 変更が小さい、緊急、または直接終える方が速い。 |
| 主線を失わずに長めの作業を調整したい。 | 並列調整のコストが得られる時間を上回る。 |

## はじめ方

次を Codex に渡してください。

```text
https://github.com/Hiroshi7296/codex-control-tower の `skills/codex-control-tower` を、私の Codex skills ディレクトリへインストールしてください。このリポジトリには任意依存の `skills/handoff` も含まれます。まず `<skills-root>/handoff/SKILL.md` が存在するか確認し、存在する場合は保持して重複インストール、上書き、リネームをしないでください。存在しない場合だけ同梱版をインストールしてください。最後に `<skills-root>/codex-control-tower/SKILL.md` と `<skills-root>/handoff/SKILL.md` がそれぞれ一つだけ利用可能であることを確認し、インストール先と検証結果を報告してください。
```

### リポジトリ構成

```text
skills/
  codex-control-tower/  # この製品の主 skill
  handoff/              # 任意の同梱依存
```

<details>
<summary>手動インストール</summary>

```bash
git clone https://github.com/Hiroshi7296/codex-control-tower.git
cd codex-control-tower
./scripts/install.sh --skills-root "<あなたの Codex skills ディレクトリ>"
```

インストーラーは既存の `handoff` を上書きしません。既存の Control Tower を置き換えるには、明示的に `--force` を渡す必要があります。
</details>

## wave の進め方

1. **判断する**：代替できない判断は管制塔に残し、総コストまたは注意力の利益が正なら境界が明確な実行を委譲します。
2. **導く**：各タスクに焦点を絞った成果と明確な担当を与えます。
3. **完了する**：結果をレビューし、修正を元のタスクで扱い、安心して wave を閉じます。

[三つの短い例](examples/) で、承認された wave、直列を選ぶ判断、焦点を絞った手直しを確認できます。

## 責任ある動作

- Codex Desktop のタスク調整向けであり、プロジェクトをまたいで利用できます。
- 行動前に、現在の Codex 環境で実際に使える機能を確認します。
- 自動調整が使えない場合、タスクを作成・監視したふりをせず、明確に伝えます。
- `handoff` は後続タスクが前の文脈を本当に必要とする時だけ使い、内容を簡潔かつ安全に保ちます。

## コントリビューション

英語 README が正本です。ユーザー向けの文章を変える場合は、中国語と日本語も更新し、次を実行してください。

```bash
node scripts/validate-package.mjs
```

詳しくは [CONTRIBUTING.md](CONTRIBUTING.md)、非公開の脆弱性報告は [SECURITY.md](SECURITY.md) を参照してください。

## 帰属

任意で同梱される [`handoff`](skills/handoff/SKILL.md) は、Matt Pocock による [mattpocock/skills](https://github.com/mattpocock/skills) の [handoff skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) をもとに改変しています。元のコンパクトな引き継ぎ設計を提供した [Matt Pocock](https://github.com/mattpocock) に感謝します。MIT notice は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に保存されています。
