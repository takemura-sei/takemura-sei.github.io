export interface Work {
  /** URL に使う識別子(/works/:slug) */
  slug: string
  title: string
  /**
   * スクリーンショット。public/ からのパスで書く(例: '/images/works/pokedex.png')
   * 16:9 の画像がきれいに収まる。省略すると画像なしで表示される
   */
  image?: string
  /** 一覧に出す1行説明 */
  summary: string
  /** 技術スタック */
  stack: string[]
  /** 数字で語れる成果(一覧のカードにも出る) */
  highlights: string[]
  /** 詳細ページ:作った背景・目的 */
  background: string
  /** 詳細ページ:課題と解決 */
  challenges: { problem: string; solution: string }[]
  demoUrl?: string
  repoUrl?: string
  /** 'wip' にするとカードを薄くして「開発中」バッジを付ける */
  status?: 'done' | 'wip'
  /** 開発中の作品で、今後の予定を書く(詳細ページに表示) */
  roadmap?: string[]
}

export type SkillLevel = 1 | 2 | 3 | 4 | 5

export interface SkillGroup {
  category: string
  items: { name: string; level: SkillLevel }[]
}

export interface CareerProject {
  period: string
  title: string
  /** 役割(例: フロントエンド / リード) */
  role?: string
  description: string
  stack?: string[]
}

export interface Career {
  period: string
  title: string
  description: string
  /** 会社の中で担当した案件(新しい順) */
  projects?: CareerProject[]
}

export interface ContactLink {
  label: string
  url: string
}
