---
title: "ショートコード"
weight: 10
tags: ["リファレンス"]
---
## コールアウト

注意書きを目立たせる部品です。種類は「お知らせ」「完了」「注意」「エラー」の 4 つで、ショートコードと GitHub 形式のアラート記法の 2 通りで書けます。どちらで書いても同じ見た目になります。

### ショートコードで書く

種類は `type` で、見出しは `title` で指定します。`title` を省くと種類の名前が見出しになります。

```markdown
{{</* callout type="error" title="保存できませんでした" */>}}
エラーの内容と、**解決方法**を書きます。
{{</* /callout */>}}
```

{{< callout type="info" >}}
お知らせのコールアウトです。
{{< /callout >}}

{{< callout type="success" >}}
処理が完了したことを伝えます。
{{< /callout >}}

{{< callout type="warning" >}}
注意が必要なことを伝えます。
{{< /callout >}}

{{< callout type="error" title="保存できませんでした" >}}
エラーの内容と、**解決方法**を書きます。
{{< /callout >}}

### アラート記法で書く

GitHub と同じ書き方です。ショートコードを使えない場所から持ってきた Markdown も、そのまま表示できます。見出しは記法ごとに決まった名前になります。

```markdown
> [!TIP]
> 一覧から探すより、検索のほうが早く見つかります。
```

> [!TIP]
> 一覧から探すより、検索のほうが早く見つかります。

記法と見た目の対応は次のとおりです。

| アラート記法 | 見出し | 見た目 |
| --- | --- | --- |
| `[!NOTE]` | 補足 | お知らせ |
| `[!IMPORTANT]` | 重要 | お知らせ |
| `[!TIP]` | ヒント | 完了 |
| `[!WARNING]` | 注意 | 注意 |
| `[!CAUTION]` | 警告 | エラー |

## アコーディオン

{{< details summary="よくある質問：Node.js は必要ですか？" >}}
いいえ。Hugo だけでビルドできます。
{{< /details >}}
{{< details summary="よくある質問：ダークモードはありますか？" >}}
現在はライトテーマのみです。
{{< /details >}}

## ボタン

{{< button href="/wiki" >}}プライマリ{{< /button >}}{{< button href="/wiki" variant="secondary" >}}セカンダリ{{< /button >}}{{< button href="/wiki" variant="tertiary" >}}テキスト{{< /button >}}

## 図（Mermaid）

言語に `mermaid` を指定したコードブロックは、[Mermaid](https://mermaid.js.org/) の図として表示されます。`caption` で図の説明を付けられます。

```mermaid {caption="記事を公開するまでの流れ"}
flowchart LR
  accTitle: 記事を公開するまでの流れ
  accDescr: 下書きを書き、プレビューで確認し、問題がなければ公開する。問題があれば下書きに戻る。
  A[下書きを書く] --> B[プレビューで確認]
  B --> C{問題はある？}
  C -- ない --> D[公開する]
  C -- ある --> A
```

```mermaid
sequenceDiagram
  accTitle: 検索の仕組み
  accDescr: ブラウザが検索インデックスを一度だけ取得し、以降はブラウザ内で検索する。
  actor 読者
  participant ブラウザ
  participant サーバー
  読者->>ブラウザ: 検索語を入力
  ブラウザ->>サーバー: 検索インデックスを取得（初回のみ）
  サーバー-->>ブラウザ: index.json
  ブラウザ-->>読者: 検索結果を表示
```

```mermaid {caption="記事の内訳（カテゴリ別）"}
pie
  accTitle: 記事の内訳
  accDescr: お知らせ 40 件、技術メモ 30 件、チュートリアル 20 件、その他 10 件。
  "お知らせ" : 40
  "技術メモ" : 30
  "チュートリアル" : 20
  "その他" : 10
```
