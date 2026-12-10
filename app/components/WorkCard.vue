<script setup lang="ts">
import type { Work } from '~/data/types'

defineProps<{ work: Work }>()
const asset = useAssetPath()
</script>

<template>
  <article class="card" :class="{ 'card--wip': work.status === 'wip' }">
    <div class="card__head">
      <h3 class="card__title">
        <NuxtLink :to="`/works/${work.slug}`">{{ work.title }}</NuxtLink>
      </h3>
      <span v-if="work.status === 'wip'" class="card__badge">開発中</span>
    </div>
    <img
      v-if="work.image"
      :src="asset(work.image)"
      :alt="`${work.title} のスクリーンショット`"
      class="card__image"
      width="1280"
      height="720"
      loading="lazy"
    >
    <p class="card__summary">{{ work.summary }}</p>

    <ul class="card__highlights">
      <li v-for="h in work.highlights" :key="h">{{ h }}</li>
    </ul>

    <ul class="tag-list">
      <li v-for="s in work.stack" :key="s" class="tag">{{ s }}</li>
    </ul>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.08);
}

/* 開発中:少し薄く・点線枠。ホバーで通常の濃さに戻す */
.card--wip {
  background: #f3f4f6;
  border-style: dashed;
  opacity: 0.75;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.card--wip:hover {
  opacity: 1;
}

.card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.card__badge {
  flex-shrink: 0;
  padding: 2px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
}

.card__title {
  margin: 0;
  font-size: 1.15rem;
}

/* カード全体をクリック可能にする */
.card__title a {
  color: var(--color-text);
  text-decoration: none;
}

.card__title a::after {
  content: '';
  position: absolute;
  inset: 0;
}

.card__image {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: top;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-border);
}

.card__summary {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.card__highlights {
  margin: 0;
  padding-left: 1.2em;
  font-size: 0.9rem;
  font-weight: 600;
}
</style>
