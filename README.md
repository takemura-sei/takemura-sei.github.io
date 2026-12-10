# Portfolio

Nuxt 4 で作るポートフォリオサイト。`nuxt generate` で静的生成して GitHub Pages で公開する。

## ページ構成

```
/                 トップ(1ページにセクションをまとめる)
  #about          名前・肩書き・自己紹介・GitHub などのリンク
  #skills         スキル(Frontend / Backend / Tools)
  #works          作品カード一覧 → 詳細ページへ
  #career         経歴タイムライン
/works/:slug      作品詳細(スタック・成果・背景・課題と解決・デモ/GitHub リンク)
```

## ディレクトリ

```
app/
  app.vue                 レイアウト(ヘッダー + ページ + フッター)
  assets/css/main.css     共通スタイル(色は :root の変数で調整)
  components/
    AppHeader.vue         固定ヘッダー + セクションへのナビ
    AppFooter.vue
    WorkCard.vue          作品カード
  data/
    types.ts              Work / Career の型
    profile.ts            プロフィール・スキル・経歴   ← 編集する
    works.ts              作品データ                  ← 編集する
  pages/
    index.vue
    works/[slug].vue
.github/workflows/deploy.yml   GitHub Pages への自動デプロイ
```

内容の変更は基本的に `app/data/` の2ファイルだけで済む。作品を増やすときは `works.ts` の配列に1件足せば、カードと詳細ページが自動で作られる。

## 作品のスクリーンショット

`public/images/works/` に `作品のslug.png` で置くと、カードと詳細ページのタイトル下に表示される(今は仮画像が入っているので上書きすればよい)。

- サイズは 16:9(1280×720 くらい)がおすすめ。カードでは上端を基準に 16:9 で切り抜かれる
- ファイル名や拡張子を変えるときは `works.ts` の `image` も合わせて変える
- 画像なしにしたい作品は `image` の行を消す

## ローカル開発

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # .output/public に静的ファイルを出力
```

## GitHub Pages で公開する

1. GitHub にリポジトリを作って push する
   - `ユーザー名.github.io` という名前にすると `https://ユーザー名.github.io/` で公開される
   - それ以外の名前なら `https://ユーザー名.github.io/リポジトリ名/`(公開パスはワークフローが自動で切り替える)
2. リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする
3. `main` に push すると Actions が走り、数分で公開される

## 公開前のチェック

- [ ] `works.ts` / `profile.ts` の `TODO` をすべて埋める
- [ ] `demoUrl` / `repoUrl` を実際の URL にする(空ならボタンは表示されない)
- [ ] 各作品のデモがスリープせずに開けるか確認する
- [ ] リンク先リポジトリの README を整える
