# Lucid JP

日本語サイト向けのシンプルな Hugo テーマです。ブログと Wiki をひとつのサイトで運用できます。

[デジタル庁デザインシステム（DADS）](https://design.digital.go.jp/dads/)が定めるアクセシビリティ要件とタイポグラフィを尊重して作られています。

- デモ: https://linerlock.github.io/lucid-jp/
- リポジトリ: https://github.com/linerlock/lucid-jp
- 必要なもの: Hugo 0.146.0 以上（標準版で可）。**Node.js は不要です**

> [!NOTE]
> 本テーマは DADS をもとにした**非公式**テーマです。デジタル庁が作成・推奨・保証するものではありません。

## スクリーンショット

![ホーム。上部にナビゲーションと検索窓、サイト名と説明、ボタン、最新記事の一覧](docs/screenshots/home.png)

## 特徴

- **読みやすい日本語の組版**: 本文 16px・行間 1.7・字間 0.02em。1 行はおよそ 47 字まで
- **アクセシビリティ**
  - 文字のコントラスト比 4.5:1 以上、操作要素の枠線 3:1 以上（WCAG 2.x で検証済み）
  - キーボード操作時に見失わないフォーカス表示（濃い線 + 淡いリング）
  - 操作できる部分は 44px 以上、リンクには常に下線
  - 「本文へスキップ」リンク、動きを減らす設定・強制カラーモードに対応
- **ブログ**: 記事一覧とページ送り、タグ・カテゴリ、関連記事、前後の記事、読了時間、RSS
- **Wiki**: 階層のあるサイドバー、パンくずリスト、目次（表示中の見出しを強調）、「このページを編集」リンク
- **サイト内検索**: 外部サービスなしでブラウザ内で検索。ヘッダーの検索窓には入力中に候補を表示（キーボード・スクリーンリーダー対応）
- **落ち着いた配色**: 無彩色を基調に、アクセントカラーは要所だけに使用。CSS 変数で変更できます
- **書くための部品**: 注意書き（コールアウト）、折りたたみ、ボタン、手順。GitHub 形式のアラート記法にも対応
- **図（Mermaid）**: ` ```mermaid ` のコードブロックを図にします。配色と書体はテーマに合わせ、使っているページだけで読み込みます

## クイックスタート

### 1. Hugo をインストールする

[Hugo の公式手順](https://gohugo.io/installation/)に従ってインストールします。[aqua](https://aquaproj.github.io/) を使う場合は次のとおりです。

```sh
aqua init
aqua g -i gohugoio/hugo
aqua i -l
```

### 2. サイトを作ってテーマを追加する

```sh
hugo new site my-site
cd my-site
git init
git submodule add https://github.com/linerlock/lucid-jp.git themes/hugo-lucid-jp
```

### 3. `hugo.toml` を設定する

```toml
baseURL = "https://example.com/"
locale = "ja-JP"
defaultContentLanguage = "ja"
title = "サイト名"
theme = "hugo-lucid-jp"

# 日本語の要約・読了時間を正しく計算する（必須）
hasCJKLanguage = true
summaryLength = 70

[params]
  description = "サイトの説明。ホームと検索結果に表示されます"

# 日本語の文中で改行しても余計な空白が入らないようにする（推奨）
[markup.goldmark.extensions.cjk]
  enable = true
  eastAsianLineBreaks = true

[[menus.main]]
  name = "ブログ"
  pageRef = "/posts"
  weight = 10
[[menus.main]]
  name = "Wiki"
  pageRef = "/wiki"
  weight = 20
```

> [!IMPORTANT]
> `hasCJKLanguage` と `markup` の設定はテーマ側からは引き継がれません。サイト側の `hugo.toml` に書いてください。

### 4. コンテンツを作ってプレビューする

```sh
hugo new content posts/hello.md
hugo server -D
```

http://localhost:1313/ を開きます。`hugo new content` で作った記事は下書き（`draft = true`）なので、`-D` を付けると表示されます。公開するときは `draft` を `false` にするか、行ごと削除してください。

## コンテンツの書き方

### ブログ記事

`content/posts/` に置いた記事がブログとして表示されます（`params.mainSections` で変更できます）。

```markdown
---
title: "記事のタイトル"
date: 2026-12-31
description: "一覧や検索エンジン向けの説明（省略すると本文の冒頭）"
tags: ["お知らせ", "Hugo"]
categories: ["リリース"]
---
本文
```

### Wiki

任意のセクションの `_index.md` で `type: wiki` を cascade すると、そのセクション以下が Wiki レイアウトになります。

```markdown
---
title: "Wiki"
description: "ホームのカード表示に使われる説明"
cascade:
  type: wiki
---
```

- フォルダの階層がそのままサイドバーのツリーになります。サブフォルダには `_index.md` を置いてください
- 並び順は front matter の `weight` で指定します（小さいほど上）
- `params.editURL` を設定すると、各ページに「このページを編集」リンクが付きます

```
content/wiki/
├── _index.md            # type: wiki を cascade
├── getting-started/
│   ├── _index.md        # weight: 10
│   ├── install.md
│   └── configuration.md
└── guides/
    ├── _index.md        # weight: 20
    └── shortcodes.md
```

### 検索ページ

`content/search.md` を作ると、ヘッダーに検索窓が表示され、サイト内検索が使えるようになります。検索インデックスはビルド時に自動で作られるので、`outputs` の設定は不要です。

```markdown
---
title: "検索"
layout: "search"
searchExclude: true
---
```

検索の対象から外したいページには `searchExclude: true` を書きます。

### ページ単位の設定

| front matter | 説明 |
| --- | --- |
| `description` | ページの説明（meta description・一覧の要約） |
| `toc` | `false` で目次を表示しない |
| `searchExclude` | `true` で検索の対象から外す |
| `image` | SNS 共有用の画像（OGP） |
| `weight` | 並び順（Wiki のサイドバーなど） |

## ショートコードと記法

### コールアウト（注意書き）

```markdown
{{</* callout type="warning" title="ご注意" */>}}
本文には **Markdown** が使えます。
{{</* /callout */>}}
```

`type` は `info`（既定）・`success`・`warning`・`error` です。GitHub 形式のアラート記法で書いても、同じコールアウトとして表示されます。

```markdown
> [!NOTE]
> 補足情報です。
```

`[!NOTE]` と `[!IMPORTANT]` は info、`[!TIP]` は success、`[!WARNING]` は warning、`[!CAUTION]` は error の見た目になります。見出しは「補足」「重要」「ヒント」「注意」「警告」です。

### 折りたたみ

```markdown
{{</* details summary="よくある質問：Node.js は必要ですか？" */>}}
いいえ。Hugo だけでビルドできます。
{{</* /details */>}}
```

### ボタン

```markdown
{{</* button href="/wiki/" */>}}使い方を見る{{</* /button */>}}
{{</* button href="/posts/" variant="secondary" */>}}ブログを読む{{</* /button */>}}
```

`variant` は `primary`（既定）・`secondary`・`tertiary` です。`href` にサイト内のページを指定すると、正しい URL に変換されます。

### 手順

```markdown
{{</* steps */>}}
1. 最初の手順
2. 次の手順
3. 最後の手順
{{</* /steps */>}}
```

### 図（Mermaid）

言語に `mermaid` を指定したコードブロックは、[Mermaid](https://mermaid.js.org/) の図として表示されます。`caption` で図の下に説明を付けられます。

````markdown
```mermaid {caption="記事を公開するまでの流れ"}
flowchart LR
  accTitle: 記事を公開するまでの流れ
  accDescr: 下書きを書き、プレビューで確認し、問題がなければ公開する。
  A[下書きを書く] --> B[プレビューで確認] --> C[公開する]
```
````

- 図の色と書体はテーマの CSS 変数から取るので、`custom.css` で色を変えると図にも反映されます。円グラフなどの系列色は `--lj-chart-1`〜`--lj-chart-12` です（白い文字 4.5:1 以上・白地 3:1 以上）
- 図の文字は本文と同じ 16px です。縮小はせず、幅に収まらない図は横にスクロールします
- 各図の下に「図の内容をテキストで見る」が付き、図のソースを読めます（スクリーンリーダーの利用者や、図を読み取りにくい人向け）
- スクリーンリーダー向けに、`accTitle`（図の名前）と `accDescr`（図の内容の説明）を書いてください。`accTitle` がないときは `caption` が、どちらもないときは「図」が名前になります
- ガントチャートの状態は、色に加えて枠線でも区別します（完了は破線、重要は太線）。目盛りの日付は既定で `01/15` の形になります（図の中で `axisFormat` を書くとそちらが優先されます）
- 強制カラーモード（Windows のハイコントラストなど）では、図を白い背景のまま表示します
- JavaScript が動かない環境では、図のソースがコードブロックとして表示されます

Mermaid のスクリプト（約 2.6MB）は、図を含むページがあるときだけ**ビルド時に** CDN（jsDelivr）から取得し、チェックサムを検証したうえでサイトと一緒に配信します。閲覧者のブラウザが外部に接続することはありません。取得したファイルは Hugo のキャッシュに残るので、ダウンロードは初回だけです。

ネットワークにつながらない環境でビルドする場合は、[Mermaid のリリース](https://www.npmjs.com/package/mermaid)に含まれる `dist/mermaid.min.js` をサイト側の `assets/js/vendor/mermaid.min.js` に置いてください。そちらが使われます。

## 設定パラメータ

`hugo.toml` の `[params]` で指定します。

| 名前 | 既定値 | 説明 |
| --- | --- | --- |
| `description` | なし | サイトの説明 |
| `mainSections` | `["posts"]` | ブログとして扱うセクション |
| `homeRecentPosts` | `5` | ホームに表示する最新記事の数 |
| `toc` | `true` | 目次を表示する |
| `searchSuggestions` | `true` | ヘッダーの検索窓に入力中の候補を表示する |
| `googleFonts` | `true` | Noto Sans JP / Noto Sans Mono を Google Fonts から読み込む。`false` で OS のフォントを使用 |
| `editURL` | なし | 編集リンクの URL。`{path}` が `content/` からのファイルパスに置き換わります |
| `showDadsCredit` | `false` | フッターに非公式テーマである旨と出典を表示する |
| `logo` | なし | ヘッダーに表示するロゴ画像のパス |
| `favicon` | なし | ファビコンのパス（既定はテーマのアイコン） |
| `ogImage` | なし | SNS 共有用の既定画像 |
| `ogLocale` | `ja_JP` | `og:locale` の値 |

`editURL` の例:

```toml
[params]
  editURL = "https://github.com/ユーザー名/my-site/edit/main/content/{path}"
```

### ナビゲーションにアイコン付きのリンクを置く（GitHub など）

メニュー項目の `params` で `icon` を指定すると、アイコン付きで表示されます。`iconOnly = true` にすると、PC 幅ではアイコンだけを表示します（名前はスクリーンリーダー向けに残り、スマートフォンのメニューでは名前も表示されます）。

```toml
[[menus.main]]
  name = "GitHub"
  url = "https://github.com/ユーザー名/リポジトリ名"
  weight = 50
  [menus.main.params]
    icon = "github"
    iconOnly = true
```

使えるアイコン: `github`、`rss`、`link`、`external`、`doc`、`folder`、`tag`、`edit`、`search` など（`layouts/_partials/icon.html` を参照）。

フッターのリンクは `menus.footer` で追加できます。著作権表示は `copyright` で変更できます。

## カスタマイズ

### 色を変える

サイト側に `assets/css/custom.css` を作ると、テーマの CSS の後に読み込まれます。

```css
:root {
  /* 主ボタンなどの塗り。白い文字を載せてコントラスト比 4.5:1 以上 */
  --lj-color-primary: #2f6b4a;
  --lj-color-primary-hover: #255a3d;
  /* 本文リンクなどの文字色。白い背景に対して 4.5:1 以上 */
  --lj-color-primary-text: #2f6b4a;
}
```

主な変数:

| 変数 | 用途 |
| --- | --- |
| `--lj-color-primary` / `-hover` | 主ボタン・現在地の線などの塗り |
| `--lj-color-primary-text` | 本文リンク・目次の現在位置の文字色 |
| `--lj-color-text` / `--lj-color-text-muted` | 本文・補足の文字色 |
| `--lj-color-border` / `--lj-color-border-strong` | 区切り線・入力欄などの枠線 |
| `--lj-focus-outline` / `--lj-focus-ring` | フォーカス表示 |
| `--lj-measure` | 本文 1 行の最大幅（既定 `48em`） |
| `--lj-container` / `--lj-container-wide` | ページ全体の最大幅（Wiki は wide） |

> [!WARNING]
> 色を変えるときは、コントラスト比（文字は 4.5:1 以上、枠線やフォーカス表示は 3:1 以上）を保ってください。

### `<head>` に追記する

サイト側に `layouts/_partials/head-custom.html` を作ると、`<head>` の末尾に挿入されます（アクセス解析のタグなど）。

### テンプレートを上書きする

テーマの `layouts/` と同じパスにファイルを置くと、サイト側のファイルが優先されます。

## コンテンツを書く人へ（アクセシビリティ）

テーマだけではアクセシビリティは完成しません。記事を書くときは次の点に気をつけてください。

- 画像には内容がわかる代替テキストを書く: `![会議室の配置図](room.png)`。装飾だけの画像は空にする
- 見出しは順番に使う（`##` の次に `####` を使わない）。ページのタイトルが `h1` になるので、本文は `##` から始める
- リンクテキストは行き先がわかる言葉にする（「こちら」を避ける）
- 色だけで情報を伝えない
- 表には見出し行を付ける

## GitHub Pages で公開する

リポジトリの **Settings > Pages > Build and deployment > Source** を「GitHub Actions」にして、次のワークフローを `.github/workflows/pages.yml` として追加します。

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions: {}
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          submodules: recursive   # テーマのサブモジュールを取得
          persist-credentials: false
      - uses: aquaproj/aqua-installer@966f80266c2191b1b85ff936343ebb7b6d5b9ac1 # v4.2.1
        with:
          aqua_version: v2.66.7   # aqua.yaml で固定した Hugo を使う
      - id: pages
        uses: actions/configure-pages@45bfe0192ca1faeb007ade9deae92b16b8254a0d # v6.0.0
      - run: hugo --gc --minify --baseURL "$BASE_URL/"
        env:
          HUGO_ENVIRONMENT: production
          BASE_URL: ${{ steps.pages.outputs.base_url }}
      - uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf # v5.0.1
        with:
          path: ./public
  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
```

アクションはタグではなくコミット SHA で固定しています（タグの付け替えによる改ざんを防ぐため）。更新するときは [pinact](https://github.com/suzuki-shunsuke/pinact) などのツールを使うと便利です。

aqua を使わない場合は、`aqua-installer` の代わりに Hugo をインストールするステップに置き換えてください。サイトが `https://ユーザー名.github.io/リポジトリ名/` のようなサブパスで公開されても、テーマのリンクは自動で調整されます。

## テーマを更新する

```sh
git submodule update --remote themes/hugo-lucid-jp
git add themes/hugo-lucid-jp
git commit -m "Update Lucid JP"
```

## 開発

このリポジトリの `exampleSite/` がデモサイトです（公開先: https://linerlock.github.io/lucid-jp/ ）。

```sh
aqua i -l          # aqua.yaml で固定した Hugo をインストール
cd exampleSite
hugo server
```

`main` ブランチに push すると、`.github/workflows/pages.yml` が exampleSite をビルドして GitHub Pages に公開します。

GitHub Actions のアクションは、Dependabot（`.github/dependabot.yml`）が週に 1 回更新の PR を作ります。公開から 7 日未満のリリースは取り込みません。`aqua.yaml` のツール（Hugo など）は Dependabot の対象外なので、手動で更新してください。

ワークフローの検査とアクションの更新（ツールは `aqua.yaml` で固定しています）:

```sh
aqua exec -- actionlint                      # 構文チェック
aqua exec -- zizmor .github/workflows        # セキュリティ検査
aqua exec -- pinact run -u                   # アクションを最新版の SHA に更新
aqua update-checksum                         # aqua.yaml を変えたらチェックサムを更新
```

テーマは素の CSS / JavaScript だけで作られています。npm などのビルドツールは使いません。

## ライセンス

- テーマ: [MIT License](LICENSE)
- 同梱している第三者のファイル（いずれも MIT License）
  - `assets/css/dads-tokens.css` — [@digital-go-jp/design-tokens](https://github.com/digital-go-jp/design-tokens)（© デジタル庁）。文字サイズ・行間などの値に使用
  - `assets/css/radix-colors.css` — [@radix-ui/colors](https://github.com/radix-ui/colors)（© Radix）。配色に使用

  詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。
- 図を含むサイトでは、ビルド時に取得した [Mermaid](https://github.com/mermaid-js/mermaid)（MIT License）がサイトと一緒に配信されます（リポジトリには含まれません）
- デジタル庁のロゴ・府章は含まれていません。使用しないでください。

出典：デジタル庁デザインシステムウェブサイト https://design.digital.go.jp/dads/ をもとに hugo-lucid-jp contributors 作成
