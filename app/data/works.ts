import type { Work } from './types'

// TODO: demoUrl / repoUrl を実際の URL に差し替える
export const works: Work[] = [
  {
    slug: 'pokedex',
    image: '/images/works/pokedex.png',
    title: 'ポケモン図鑑',
    summary: 'PokeAPI を直接呼んでいた構成を Supabase 経由に作り直し、表示速度を大幅に改善した図鑑アプリ',
    stack: ['Nuxt 4', 'TypeScript', 'Supabase', 'Edge Functions', 'Pinia'],
    highlights: [
      'LCP 45秒 → 2秒',
      'Lighthouse 27 → 99',
      'API 呼び出し 1,480回 → 47回',
      '転送量 233MB → 433KB',
    ],
    background:
      'v1 は Nuxt 3 から PokeAPI を直接呼ぶ構成でしたが、一覧を表示するだけで大量の通信が発生し、まともに使えない状態でした。'
      + 'v2 では Nuxt 4 + Supabase に移行し、データの取り方から作り直しました。',
    challenges: [
      {
        problem:
          '一覧の表示でポケモン 1 匹ごとに PokeAPI へリクエストしており、合計約 1,480 回・233MB の通信が発生。'
          + 'メインの表示まで 45 秒かかり、その間は画面も操作できなかった(TBT 1,340ms)',
        solution:
          'Supabase Edge Functions で PokeAPI からデータを取得・集約し、フロントからは必要な分だけまとめて受け取る構成に変更。'
          + 'リクエストは 47 回、転送量は 433KB になり、LCP は 2 秒、TBT は 0ms に改善した',
      },
      {
        problem: 'データや画像が後から読み込まれるたびにレイアウトが大きくずれていた(CLS 0.636)',
        solution: '読み込み中はスケルトンを表示して、表示領域を先に確保するようにした。CLS は 0 に改善',
      },
      {
        problem: 'ログインしたユーザーだけが使える機能の作り方を学びたかった',
        solution: 'Supabase の認証を組み込み、お気に入り登録をログインユーザー限定の機能として実装した',
      },
    ],
    demoUrl: '',
    repoUrl: '',
  },
  {
    slug: 'typing-battle',
    image: '/images/works/typing-battle.png',
    title: 'タイピングバトル',
    summary: '2 人がリアルタイムで対戦する日本語ローマ字タイピングゲーム',
    stack: ['Nuxt 3', 'TypeScript', 'Supabase Realtime', 'Claude Code'],
    highlights: [
      'ログイン不要ですぐに対戦できる',
      'WebSocket サーバーなしでオンライン対戦',
      'Claude Code を使った AI 駆動開発',
    ],
    background:
      'タイピングの速さで対戦できるゲームを作りたいと思ったのがきっかけです。'
      + '単語を正しく打つと相手に攻撃でき、連続で正解するほどダメージが上がり、HP が 0 になった方の負けというルールにしました。',
    challenges: [
      {
        problem:
          'ログインを必須にすると、「ちょっと遊んでみたい」という気持ちを削いでしまう。'
          + 'また、アカウント情報を預かる分、セキュリティ面で守るものも増える',
        solution:
          'ログインなしで対戦できるゲームにすることにこだわった。'
          + 'アカウントを持たない設計にしたことで、個人情報を管理する必要もなくなった',
      },
      {
        problem:
          'リアルタイムのオンライン対戦には通常 WebSocket サーバーが必要で、サーバーの構築・ホスティング・ルーム管理まで考えると負担が大きい。'
          + '相談した AI からも「難易度が高いので、AI 相手の 1 人プレイにしてはどうか」と提案された',
        solution:
          'Supabase に Realtime 機能があることを知っていたので、自分から Supabase Realtime を使う方針を AI に指示した。'
          + '自前のサーバーを持たずにフロントエンドだけでリアルタイム対戦を実現でき、実装の手間を大きく減らせた',
      },
      {
        problem: '対戦・HP・コンボ・演出まで一度に作ると、どこで問題が起きているのか切り分けにくい',
        solution:
          '「ローカルでのタイピング → オンライン同期 → バトルシステム → 演出」の 4 段階に分け、段階ごとに動作を確かめながら積み上げた',
      },
      {
        problem: 'AI に実装を任せる場面が多く、方針がぶれやすかった',
        solution:
          'Claude Code 用に CLAUDE.md を用意し、技術スタック・開発の段階・ブランチ運用などのルールを明文化してから開発を進めた',
      },
    ],
    demoUrl: '',
    repoUrl: '',
  },
  {
    slug: 'sports-booking',
    image: '/images/works/sports-booking.png',
    title: 'スポーツ施設予約',
    summary: '複数の施設・コートを管理できる予約システム(フルスタック)',
    stack: ['Nuxt 3', 'Express', 'TypeScript', 'Prisma', 'Supabase', 'JWT'],
    highlights: ['バックエンドから一人で開発', '管理者 / スタッフ / 利用者の 3 ロール構成'],
    background:
      'Express + Nuxt で作った Todo アプリで Express・Prisma・JWT 認証の基本を学んだので、'
      + '次の段階として、複数の施設・コートや管理画面を持つ中規模のシステムに挑戦しています。',
    // 開発中のため、課題と解決は完成してから書く(空なら詳細ページに表示されない)
    challenges: [],
    demoUrl: '',
    repoUrl: '',
    status: 'wip',
    // TODO: 進み具合に合わせて書き換える
    roadmap: [
      '施設・コートの API',
      '予約ロジック(同じ時間帯の重複チェック)',
      'Nuxt 3 での画面作成',
      '管理画面',
      'デプロイ',
    ],
  },
]
