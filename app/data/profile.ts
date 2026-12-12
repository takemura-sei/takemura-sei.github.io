import type { Career, ContactLink, SkillGroup, SkillLevel } from './types'

export const profile = {
  name: 'タケムラ セイ',
  nameEn: 'Sei Takemura',
  role: 'Frontend Engineer',
  // プロフィール写真。public/images/profile.png を自分の写真で上書きする(正方形がおすすめ)
  // 写真を出さない場合は空文字にする
  avatar: '/images/profile.jpeg',
  // 写真の下に小さく出す情報。不要な行は消せば表示されない
  facts: [
    { label: '出身', value: '大阪府' },
    { label: '生年月日', value: '1997.11' },
    { label: '趣味', value: 'フットサル / デジタルイラスト' },
  ],
  intro:
    'Vue / Nuxt を中心に、クレジットカード会社の会員向けサービスのフロントエンド開発に約3年携わっています。'
    + '現在はバックエンドまで含めたフルスタックな開発に取り組み、将来は技術を活かしながらチームをまとめるプレイングマネージャーを目指しています。',
  links: {
    github: 'https://github.com/takemura-sei',
    // 必要なものだけ残す
    zenn: '',
    x: '',
  },
}

/**
 * Contact セクション。
 *   - メールを公開したくなければ email を空文字にする(ボタンが消える)
 *   - links は不要な行を消す / 必要なら足す
 */
export const contact: { message: string; email: string; links: ContactLink[] } = {
  message: 'カジュアル面談のご相談など、お気軽にご連絡ください。',
  email: 'poketest0917@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/takemura-sei' },
  ],
}

/**
 * スキルのレベル(1〜5)。バーの横に出る説明文もここで決める。
 * 面接で深掘りされても説明できるレベルにしておくのがおすすめ。
 */
export const skillLevels: Record<SkillLevel, string> = {
  1: '学習中',
  2: '個人開発で使用',
  3: '実務で使用',
  4: '実務で自走できる',
  5: 'チームをリードできる',
}

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'Vue 3', level: 4 },
      { name: 'Nuxt 3 / 4', level: 4 },
      { name: 'TypeScript', level: 3 },
      { name: 'Pinia', level: 3 },
      { name: 'React', level: 1 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Supabase', level: 2 },
      { name: 'Node.js / Express', level: 2 },
      { name: 'Prisma', level: 2 },
      { name: 'PostgreSQL', level: 2 },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git / GitHub', level: 4 },
      { name: 'Builder.io', level: 4 },
      { name: 'Vitest', level: 2 },
      { name: 'Claude Code', level: 3 },
    ],
  },
]

/**
 * 経歴。会社ごとに担当案件(projects)を新しい順に並べる。
 * 常駐先の社名は出さず「クレジットカード会社」のようにぼかしておくのが無難
 */
export const careers: Career[] = [
  {
    period: '2023.04 - 現在',
    title: '株式会社メンバーズ / フロントエンドエンジニア',
    description:
      'クレジットカード会社に常駐し、会員向け Web サービス・アプリ内画面のフロントエンド開発を担当。',
    projects: [
      {
        period: '2026.08 - 現在',
        title: '追加カード申込フォームの刷新',
        role: 'フロントエンド / タスク管理',
        description:
          '既存会員向け申込フォームを JSF から Vue へ移行する大型改修。約30名のスクラム体制にフロントエンド担当として参加し、'
          + 'フロントの中心としてタスクの切り出し・メンバーへの割り振りとスケジュール管理も担当。',
        stack: ['Vue 3', 'TypeScript', 'スクラム'],
      },
      {
        period: '2025.06 - 現在',
        title: 'Builder.io の導入',
        role: '導入リード',
        description:
          'Figma のデザインからコードを自動生成する AI ツール Builder.io の導入を主導。'
          + 'デザイナーと分担して Figma の作り方とプロンプトを整備し、コーディング知識の少ない部署(月30本のキャンペーンページを制作)にも展開。'
          + 'レビューを挟む運用で品質を保ちつつ、コーディング時間を約70%削減した。',
        stack: ['Builder.io', 'Figma', 'Vue'],
      },
      {
        period: '2024.10 - 2025.01',
        title: '分割払いシミュレーションページ改修',
        role: 'フロントエンド',
        description:
          'キャンペーン期間中の金利優遇に対応するため、借入月・支払回数から月々の返済額を算出する計算ロジックを設計・実装。'
          + '提供された計算仕様に誤りが多かったため、自ら計算式を検証して Excel の検証表にまとめ、チームの品質担保を主導した。'
          + 'あわせて、保守性に課題のあった既存の JS を機能追加と並行してリファクタリングした。',
        stack: ['JavaScript', 'HTML / CSS'],
      },
      {
        period: '',
        title: 'その他の案件',
        description: 'LINE LIFF アプリ、Dynamic Yield を使ったパーソナライズ施策 など',
      },
    ],
  },
  {
    period: '2023.03',
    title: '東洋大学 卒業',
    description: '情報連携学部 情報連携学科にて、Web デザインや基礎的なプログラミングについて学ぶ。',
  },
]
