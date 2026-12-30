---
title: "インストール"
weight: 10
---
## 必要なもの

- Hugo 0.146.0 以上（標準版で動作します。extended 版は不要です）
- Node.js は**不要**です

## Hugo のインストール

[aqua](https://aquaproj.github.io/) を使う場合は、リポジトリの `aqua.yaml` でバージョンが固定されています。

{{< steps >}}
1. aqua をインストールします。
2. リポジトリ直下で次を実行します。

   ```sh
   aqua i -l
   ```

3. `hugo version` で確認します。
{{< /steps >}}

## テーマの追加

Git サブモジュールとして追加します。

```sh
git submodule add https://github.com/takahisa/hugo-theme-lucid-jp.git themes/hugo-lucid-jp
```

`hugo.toml` にテーマを指定します。

```toml
theme = "hugo-lucid-jp"
hasCJKLanguage = true
```

> [!IMPORTANT]
> `hasCJKLanguage = true` を設定しないと、要約や読了時間が正しく計算されません。
