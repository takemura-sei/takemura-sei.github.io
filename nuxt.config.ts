// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // `nuxt generate` でリンクをたどって全ページを静的 HTML に事前生成する
  // (GitHub Pages は静的ホスティングのため)

  app: {
    // 公開パス。GitHub Actions 側で環境変数 BASE_URL を渡す
    // ユーザー名.github.io リポジトリなら '/'、それ以外は '/リポジトリ名/'
    baseURL: process.env.BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'ja' },
      title: 'Takemura Sei | Portfolio',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'フロントエンドエンジニア タケムラ セイのポートフォリオ' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
})
