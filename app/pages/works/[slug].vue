<script setup lang="ts">
import { works } from '~/data/works'

const route = useRoute()
const work = works.find((w) => w.slug === route.params.slug)

if (!work) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', fatal: true })
}

useHead({ title: `${work.title} | Works` })
const asset = useAssetPath()
</script>

<template>
  <article v-if="work" class="section">
    <div class="container detail">
      <NuxtLink :to="{ path: '/', hash: '#works' }" class="detail__back">← Works 一覧へ</NuxtLink>

      <h1 class="detail__title">{{ work.title }}</h1>
      <p v-if="work.status === 'wip'" class="detail__wip">この作品は現在開発中です</p>
      <img
        v-if="work.image"
        :src="asset(work.image)"
        :alt="`${work.title} のスクリーンショット`"
        class="detail__image"
        width="1280"
        height="720"
      >
      <p class="detail__summary">{{ work.summary }}</p>

      <div class="detail__links">
        <a v-if="work.demoUrl" :href="work.demoUrl" class="button button--primary" target="_blank" rel="noopener">デモを見る</a>
        <a v-if="work.repoUrl" :href="work.repoUrl" class="button" target="_blank" rel="noopener">GitHub</a>
      </div>

      <section>
        <h2>技術スタック</h2>
        <ul class="tag-list">
          <li v-for="s in work.stack" :key="s" class="tag">{{ s }}</li>
        </ul>
      </section>

      <section>
        <h2>{{ work.status === 'wip' ? 'ポイント' : '成果' }}</h2>
        <ul>
          <li v-for="h in work.highlights" :key="h">{{ h }}</li>
        </ul>
      </section>

      <section>
        <h2>背景</h2>
        <p>{{ work.background }}</p>
      </section>

      <section v-if="work.challenges.length">
        <h2>課題と解決</h2>
        <dl class="challenges">
          <template v-for="(c, i) in work.challenges" :key="i">
            <dt>課題:{{ c.problem }}</dt>
            <dd>解決:{{ c.solution }}</dd>
          </template>
        </dl>
      </section>

      <section v-if="work.roadmap?.length">
        <h2>今後の予定</h2>
        <ul>
          <li v-for="r in work.roadmap" :key="r">{{ r }}</li>
        </ul>
      </section>
    </div>
  </article>
</template>

<style scoped>
.detail {
  max-width: 760px;
}

.detail__back {
  font-size: 0.9rem;
  text-decoration: none;
}

.detail__title {
  margin: 16px 0 8px;
  font-size: 2rem;
}

.detail__wip {
  display: inline-block;
  margin: 0 0 8px;
  padding: 4px 12px;
  font-size: 0.85rem;
  color: #92400e;
  background: #fef3c7;
  border-radius: 8px;
}

.detail__image {
  display: block;
  width: 100%;
  height: auto;
  margin: 16px 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.detail__summary {
  color: var(--color-muted);
}

.detail__links {
  display: flex;
  gap: 12px;
  margin: 24px 0 8px;
}

.detail h2 {
  margin: 40px 0 12px;
  font-size: 1.2rem;
}

.challenges dt {
  font-weight: 600;
}

.challenges dd {
  margin: 4px 0 20px;
  padding-left: 1em;
  border-left: 3px solid var(--color-accent);
}
</style>
