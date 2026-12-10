import type { Career, ContactLink, SkillGroup, SkillLevel } from './types'

export const profile = {
  name: 'タケムラ セイ',
  nameEn: 'Sei Takemura',
  role: 'Frontend Engineer',
  // プロフィール写真。public/images/profile.png を自分の写真で上書きする(正方形がおすすめ)
  // 写真を出さない場合は空文字にする
  avatar: '/images/profile.png',
  // 写真の下に小さく出す情報。不要な行は消せば表示されない
  // TODO: 出身地・生年月日を自分のものに書き換える
  facts: [
    { label: '出身', value: '〇〇県' },
    { label: '生年月日', value: '20XX.XX.XX' },
    { label: '趣味', value: 'フットサル / デジタルイラスト' },
  ],
  // TODO: 自己紹介文は自分の言葉で調整する
  intro:
    'Vue / Nuxt を中心に、クレジットカード会社の会員向けサービスのフロントエンド開発に約3年携わっています。'
    + '現在はバックエンドまで含めたフルスタックな開発に取り組み、将来は技術を活かしながらチームをまとめるプレイングマネージャーを目指しています。',
  links: {
    github: 'https://github.com/TODO',
    // 必要なものだけ残す
    zenn: '',
    x: '',
  },
}

/**
 * Contact セクション。
 * TODO: メールアドレスと各サービスの URL を自分のものに書き換える
 *   - メールを公開したくなければ email を空文字にする(ボタンが消える)
 *   - links は不要な行を消す / 必要なら足す
 */
export const contact: { message: string; email: string; links: ContactLink[] } = {
  message: 'カジュアル面談のご相談など、お気軽にご連絡ください。',
  email: 'your.name@example.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/TODO' },
    { label: 'Findy', url: 'https://findy-code.io/TODO' },
    { label: 'Wantedly', url: 'https://www.wantedly.com/id/TODO' },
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

// TODO: レベルは仮の値。自分の感覚に合わせて調整する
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
 * TODO: 期間・内容を職務経歴書に合わせて書き換える(20XX.XX は仮)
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
        period: '20XX.XX - 20XX.XX',
        title: 'Builder.io の導入',
        role: '導入リード',
        description:
          'ノーコード CMS の Builder.io 導入を主導。コンポーネント設計と運用フローを整え、コーディング工数を約70%削減。',
        stack: ['Builder.io', 'Vue'],
      },
      {
        period: '20XX.XX - 20XX.XX',
        title: 'アプリ内 WebView 同意画面のリニューアル',
        role: 'フロントエンド',
        description: '(TODO: 概要)予定より前倒しでリリース。',
        stack: ['Vue'],
      },
      {
        period: '20XX.XX - 20XX.XX',
        title: 'その他の案件',
        description: '分割払いシミュレーション、LINE LIFF アプリ、Dynamic Yield を使ったパーソナライズ施策 など',
      },
    ],
  },
  {
    period: '2023.03',
    title: '東洋大学 卒業',
    description: '',
  },
]
