<script setup lang="ts">
import type { SkillLevel } from '~/data/types'
import { skillLevels } from '~/data/profile'

const props = defineProps<{ name: string; level: SkillLevel }>()
const max = 5
// レベルの説明はホバー時のツールチップと読み上げで使う(画面上の凡例は Skills 見出しの横)
const label = computed(() => skillLevels[props.level])
</script>

<template>
  <div class="skill" :title="`${name}:${label}`">
    <span class="skill__name">{{ name }}</span>
    <div
      class="skill__bar"
      role="meter"
      :aria-label="name"
      :aria-valuenow="level"
      aria-valuemin="1"
      :aria-valuemax="max"
      :aria-valuetext="label"
    >
      <span
        v-for="i in max"
        :key="i"
        class="skill__segment"
        :class="{ 'is-filled': i <= level }"
      />
    </div>
  </div>
</template>

<style scoped>
.skill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.9rem;
}

.skill__name {
  font-weight: 600;
}

.skill__bar {
  display: grid;
  grid-template-columns: repeat(5, 16px);
  gap: 3px;
  flex-shrink: 0;
}

.skill__segment {
  height: 8px;
  border-radius: 2px;
  background: var(--color-border);
}

.skill__segment.is-filled {
  background: var(--color-accent);
}
</style>
