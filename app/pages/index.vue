<script setup lang="ts">
import { profile, skills, skillLevels, careers, contact } from '~/data/profile'
import { works } from '~/data/works'

const asset = useAssetPath()

// スマホの Skills カルーセルで、今どのカードを見ているか
const skillsEl = ref<HTMLElement | null>(null)
const activeSkill = ref(0)

function onSkillsScroll() {
  const el = skillsEl.value
  if (!el) return
  const maxScroll = el.scrollWidth - el.clientWidth
  if (maxScroll <= 0) return
  // 端まで来たら最後のカードを選ぶ(最後のカードは左端まで寄らないため)
  activeSkill.value = Math.round((el.scrollLeft / maxScroll) * (skills.length - 1))
}
</script>

<template>
  <div>
    <!-- Hero / About -->
    <section id="about" class="section hero">
      <div class="container hero__inner">
        <div class="hero__text">
          <p class="hero__role">{{ profile.role }}</p>
          <h1 class="hero__name">{{ profile.name }}</h1>
          <p class="hero__intro">{{ profile.intro }}</p>
          <div class="hero__links">
            <a v-if="profile.links.github" :href="profile.links.github" class="button button--primary" target="_blank" rel="noopener">GitHub</a>
            <a v-if="profile.links.zenn" :href="profile.links.zenn" class="button" target="_blank" rel="noopener">Zenn</a>
            <a v-if="profile.links.x" :href="profile.links.x" class="button" target="_blank" rel="noopener">X</a>
          </div>
        </div>
        <div v-if="profile.avatar || profile.facts.length" class="hero__aside">
          <img
            v-if="profile.avatar"
            :src="asset(profile.avatar)"
            :alt="`${profile.name} の写真`"
            class="hero__avatar"
            width="240"
            height="240"
          >
          <dl v-if="profile.facts.length" class="hero__facts">
            <div v-for="f in profile.facts" :key="f.label" class="hero__fact">
              <dt>{{ f.label }}</dt>
              <dd>{{ f.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Skills -->
    <section id="skills" class="section">
      <div class="container">
        <div class="skills__header">
          <h2 class="section-title">Skills</h2>
          <!-- バーの目盛りの意味(各スキルの横には出さず、ここにまとめて表示) -->
          <ul class="skills__legend">
            <li v-for="(label, lv) in skillLevels" :key="lv">
              <span class="skills__legend-num">{{ lv }}</span>{{ label }}
            </li>
          </ul>
        </div>
        <div ref="skillsEl" class="skills" @scroll.passive="onSkillsScroll">
          <div v-for="group in skills" :key="group.category" class="skills__group">
            <h3 class="skills__category">{{ group.category }}</h3>
            <ul class="skills__list">
              <li v-for="item in group.items" :key="item.name">
                <SkillBar :name="item.name" :level="item.level" />
              </li>
            </ul>
          </div>
        </div>
        <!-- スマホのカルーセル用の位置インジケーター(PC では非表示) -->
        <ul class="skills__dots" aria-hidden="true">
          <li v-for="(g, i) in skills" :key="g.category" :class="{ 'is-active': i === activeSkill }" />
        </ul>
      </div>
    </section>

    <!-- Works -->
    <section id="works" class="section">
      <div class="container">
        <h2 class="section-title">Works</h2>
        <div class="works">
          <WorkCard v-for="work in works" :key="work.slug" :work="work" />
        </div>
      </div>
    </section>

    <!-- Career -->
    <section id="career" class="section">
      <div class="container">
        <h2 class="section-title">Career</h2>
        <ol class="timeline">
          <li v-for="c in careers" :key="c.period + c.title" class="timeline__item">
            <p class="timeline__period">{{ c.period }}</p>
            <h3 class="timeline__title">{{ c.title }}</h3>
            <p v-if="c.description" class="timeline__desc">{{ c.description }}</p>

            <!-- 担当案件 -->
            <ul v-if="c.projects?.length" class="projects">
              <li v-for="pj in c.projects" :key="pj.title" class="project">
                <div class="project__head">
                  <h4 class="project__title">{{ pj.title }}</h4>
                  <span class="project__period">{{ pj.period }}</span>
                </div>
                <p v-if="pj.role" class="project__role">{{ pj.role }}</p>
                <p class="project__desc">{{ pj.description }}</p>
                <ul v-if="pj.stack?.length" class="tag-list">
                  <li v-for="s in pj.stack" :key="s" class="tag">{{ s }}</li>
                </ul>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section contact">
      <div class="container contact__inner">
        <h2 class="section-title">Contact</h2>
        <p class="contact__message">{{ contact.message }}</p>
        <div class="contact__links">
          <a v-if="contact.email" :href="`mailto:${contact.email}`" class="button button--primary">メールで連絡する</a>
          <a
            v-for="l in contact.links"
            :key="l.label"
            :href="l.url"
            class="button"
            target="_blank"
            rel="noopener"
          >{{ l.label }}</a>
        </div>
        <p v-if="contact.email" class="contact__email">{{ contact.email }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: 72px 0 24px;
}

.hero__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
}

.hero__aside {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.hero__facts {
  display: grid;
  gap: 2px;
  margin: 0;
  font-size: 0.8rem;
  color: var(--color-muted);
}

.hero__fact {
  display: flex;
  gap: 12px;
}

.hero__fact dt {
  min-width: 4.5em;
  font-weight: 600;
}

.hero__fact dd {
  margin: 0;
  /* 「デジタルイ/ラスト」のような単語途中の改行を防ぎ、スペースの位置で折り返す */
  word-break: keep-all;
  overflow-wrap: anywhere;
}

.hero__avatar {
  flex-shrink: 0;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid var(--color-surface);
  box-shadow: 0 4px 24px rgb(0 0 0 / 0.08);
}

/* スマホ:写真を上に小さく出す */
@media (max-width: 600px) {
  .hero__inner {
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: 24px;
  }

  /* スマホ:写真の右に情報を並べて縦の長さを抑える */
  .hero__aside {
    flex-direction: row;
    gap: 20px;
  }

  .hero__avatar {
    width: 120px;
    height: 120px;
  }
}

.hero__role {
  margin: 0;
  color: var(--color-accent);
  font-weight: 600;
}

.hero__name {
  margin: 4px 0 16px;
  font-size: 2.5rem;
}

.hero__intro {
  max-width: 640px;
  color: var(--color-muted);
}

.hero__links {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.skills__header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 24px;
}

.skills__header .section-title {
  margin: 0;
}

.skills__legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.75rem;
  color: var(--color-muted);
}

.skills__legend-num {
  margin-right: 4px;
  font-weight: 700;
  color: var(--color-accent);
}

/* PC では3列、狭い画面では自動で折り返す */
.skills {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.skills__group {
  padding: 20px 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
}

.skills__list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills__category {
  margin: 0 0 12px;
  font-size: 1rem;
  color: var(--color-muted);
}

/* スマホ:横スワイプのカルーセル。次のカードを少し見せてスクロールできることを伝える */
@media (max-width: 600px) {
  .skills {
    display: flex;
    gap: 12px;
    margin: 0 -20px;
    padding: 0 20px 8px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding: 0 20px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .skills::-webkit-scrollbar {
    display: none;
  }

  .skills__group {
    flex: 0 0 82%;
    scroll-snap-align: start;
  }
}

.skills__dots {
  display: none;
}

@media (max-width: 600px) {
  .skills__dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
  }

  .skills__dots li {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-border);
    transition: background 0.2s, width 0.2s;
  }

  .skills__dots li.is-active {
    width: 16px;
    border-radius: 3px;
    background: var(--color-accent);
  }
}

.works {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 2px solid var(--color-border);
}

.timeline__item {
  position: relative;
  padding: 0 0 24px 24px;
}

.timeline__item::before {
  content: '';
  position: absolute;
  left: -7px;
  top: 8px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-accent);
}

.timeline__period {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.timeline__title {
  margin: 0;
  font-size: 1.05rem;
}

.timeline__desc {
  margin: 4px 0 0;
  font-size: 0.9rem;
}

.projects {
  display: grid;
  gap: 12px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.project {
  display: grid;
  gap: 6px;
  padding: 16px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
}

.project__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
}

.project__title {
  margin: 0;
  font-size: 0.95rem;
}

.project__period {
  font-size: 0.8rem;
  color: var(--color-muted);
}

.project__role {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-accent);
}

.project__desc {
  margin: 0;
  font-size: 0.875rem;
}

.contact {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
}

.contact__inner {
  text-align: center;
}

.contact__message {
  margin: -16px 0 24px;
  color: var(--color-muted);
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.contact__email {
  margin: 12px 0 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}
</style>
