<script setup lang="ts">
import { profile } from '~/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <small>&copy; {{ year }} {{ profile.nameEn }}</small>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 24px 0;
  text-align: center;
  color: var(--color-muted);
  border-top: 1px solid var(--color-border);
}
</style>
