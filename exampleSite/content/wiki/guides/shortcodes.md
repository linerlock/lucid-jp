---
title: "ショートコード"
weight: 10
tags: ["リファレンス"]
---
## コールアウト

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

## アラート記法

> [!NOTE]
> 補足情報です。

> [!CAUTION]
> 取り消せない操作の前に警告します。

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
