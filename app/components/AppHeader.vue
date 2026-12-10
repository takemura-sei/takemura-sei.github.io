<script setup lang="ts">
import { profile } from '~/data/profile'

const navItems = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Works', hash: '#works' },
  { label: 'Career', hash: '#career' },
  { label: 'Contact', hash: '#contact' },
]
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink to="/" class="header__logo">{{ profile.nameEn }}</NuxtLink>
      <nav>
        <ul class="header__nav">
          <li v-for="item in navItems" :key="item.hash">
            <NuxtLink :to="{ path: '/', hash: item.hash }">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgb(255 255 255 / 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
}

.header__logo {
  font-weight: 700;
  color: var(--color-text);
  text-decoration: none;
}

.header__nav {
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.9rem;
}

.header__nav a {
  color: var(--color-muted);
  text-decoration: none;
}

.header__nav a:hover {
  color: var(--color-text);
}

@media (max-width: 600px) {
  .header__inner {
    gap: 12px;
  }

  .header__logo {
    flex-shrink: 0;
    font-size: 0.85rem;
  }

  .header__nav {
    gap: 10px;
    font-size: 0.75rem;
  }
}
</style>
