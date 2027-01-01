---
title: "設定"
weight: 20
---
## パラメータ

| 名前 | 既定値 | 説明 |
| --- | --- | --- |
| `params.description` | なし | サイトの説明。ホームに表示されます |
| `params.mainSections` | `["posts"]` | ブログとして扱うセクション |
| `params.googleFonts` | `true` | Noto Sans JP を Google Fonts から読み込む |
| `params.toc` | `true` | 目次を表示する |
| `params.editURL` | なし | 「このページを編集」リンクの URL |
| `params.showDadsCredit` | `false` | フッターに非公式テーマである旨と出典を表示する |

## Wiki セクションを作る

任意のセクションの `_index.md` で `type: wiki` を指定すると、サイドバー付きの Wiki レイアウトになります。

```yaml
---
title: "Wiki"
cascade:
  type: wiki
---
```

## 色を変える

`assets/css/custom.css` を作成し、変数を上書きします。

```css
:root {
  --lj-color-primary: #2f6b4a;       /* 主ボタンなどの塗り */
  --lj-color-primary-hover: #255a3d;
  --lj-color-primary-text: #2f6b4a;  /* 本文リンクの色 */
}
```

{{< callout type="warning" >}}
色を変えるときは、白い背景に対して**コントラスト比 4.5:1 以上**を保ってください。
{{< /callout >}}
