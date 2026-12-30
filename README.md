# Lucid JP

[デジタル庁デザインシステム（DADS）](https://design.digital.go.jp/dads/)が定めるアクセシビリティ要件とタイポグラフィを尊重した、日本語サイト向けのシンプルな Hugo テーマです。ブログと Wiki をひとつのサイトで運用できます。

> 本テーマは DADS をもとにした**非公式**テーマです。デジタル庁が作成・推奨・保証するものではありません。
> 出典：デジタル庁デザインシステムウェブサイト https://design.digital.go.jp/dads/ をもとに hugo-lucid-jp contributors 作成

## 特徴

- **日本語の組版**: 本文 16px・行間 1.7・字間 0.02em、見出しは DADS の見出しスケールに準拠
- **アクセシビリティ**: 文字のコントラスト 4.5:1 以上、操作要素の枠線 3:1 以上、濃い線 3px + 淡い indigo のリングによるフォーカス表示（DADS の二重リング方式を細身にしたもの。WCAG 2.4.7 / 1.4.11 / 2.4.13）、操作対象 44px 以上、常に下線のあるリンク、本文へスキップ、`prefers-reduced-motion` / 強制カラーモード対応
- **ブログ**: 記事一覧・ページ送り・タグ／カテゴリ・関連記事・前後の記事・読了時間
- **Wiki**: 入れ子のサイドバーナビ、パンくず、目次（表示中の見出しをハイライト）、「このページを編集」リンク
- **サイト内検索**: ビルド時にインデックスを生成し、ブラウザ内で検索（外部サービス不要）。ヘッダーの検索窓は入力中に候補を表示（WAI-ARIA APG のコンボボックスパターンに準拠。キーボード・スクリーンリーダー対応）
- **Node.js 不要**: 素の CSS / JS のみ。Hugo（標準版）だけでビルドできます
- **落ち着いた配色**: [Radix Colors](https://www.radix-ui.com/colors) の無彩色（slate）を基調に、アクセント（indigo）は本文リンク・主ボタン・現在地・フォーカスだけに使用。すべての組み合わせを WCAG 2.x のコントラスト比で検証済み。CSS 変数で変更できます

## 必要なもの

- Hugo 0.146.0 以上（標準版で可）
- Hugo は [aqua](https://aquaproj.github.io/) で管理しています: `aqua i -l`

## 使い方

```sh
git submodule add <このリポジトリの URL> themes/hugo-lucid-jp
```

`hugo.toml`:

```toml
theme = "hugo-lucid-jp"
defaultContentLanguage = "ja"
hasCJKLanguage = true   # 日本語の要約・読了時間を正しく計算

[params]
  description = "サイトの説明"
  mainSections = ["posts"]

[[menus.main]]
  name = "ブログ"
  pageRef = "/posts"
  weight = 10
```

### Wiki セクション

任意のセクションの `_index.md` で `type: wiki` を cascade します。

```yaml
---
title: "Wiki"
cascade:
  type: wiki
---
```

ページの並び順は `weight` で指定します。

### 検索ページ

`content/search.md` を作成すると、ヘッダーに検索欄が表示されます。

```yaml
---
title: "検索"
layout: "search"
searchExclude: true
---
```

### パラメータ

| 名前 | 既定値 | 説明 |
| --- | --- | --- |
| `description` | なし | サイトの説明（ホーム・meta） |
| `mainSections` | `["posts"]` | ブログとして扱うセクション |
| `homeRecentPosts` | `5` | ホームに表示する記事数 |
| `toc` | `true` | 目次を表示（ページ側で `toc: false` 可） |
| `googleFonts` | `true` | Noto Sans JP / Noto Sans Mono を Google Fonts から読み込む |
| `editURL` | なし | 編集リンク。`{path}` がファイルパスに置換されます |
| `showDadsCredit` | `true` | フッターに非公式表記・出典を表示 |
| `searchSuggestions` | `true` | ヘッダーの検索窓に入力中の候補を表示 |
| `logo` / `favicon` / `ogImage` | なし | 画像のパス |
| `ogLocale` | `ja_JP` | `og:locale` |

ページの front matter: `toc`, `searchExclude`, `image`, `description`。

### ショートコード

| 名前 | 例 |
| --- | --- |
| `callout` | `{{</* callout type="warning" title="注意" */>}}本文{{</* /callout */>}}`（info / success / warning / error） |
| `details` | `{{</* details summary="質問" */>}}回答{{</* /details */>}}` |
| `button` | `{{</* button href="/wiki/" variant="secondary" */>}}ラベル{{</* /button */>}}` |
| `steps` | `{{</* steps */>}}` 内に番号付きリスト |

GitHub 形式のアラート（`> [!NOTE]` など）もコールアウトとして表示されます。

### カスタマイズ

サイト側に `assets/css/custom.css` を置くとテーマ CSS の後に読み込まれます。

```css
:root {
  /* 塗り（白文字を載せて 4.5:1 以上）と文字色（白地に 4.5:1 以上） */
  --lj-color-primary: #2f6b4a;
  --lj-color-primary-hover: #255a3d;
  --lj-color-primary-text: #2f6b4a;
}
```

`<head>` への追記は `layouts/_partials/head-custom.html` で行えます。

## 開発

```sh
aqua i -l
cd exampleSite
hugo server
```

## ライセンス

- テーマ: [MIT](LICENSE)
- 同梱している `assets/css/dads-tokens.css`（@digital-go-jp/design-tokens, MIT, © デジタル庁）、`assets/css/radix-colors.css`（@radix-ui/colors, MIT, © Radix）ほか第三者のライセンスは [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。
- デジタル庁のロゴ・府章は含まれていません。使用しないでください。
