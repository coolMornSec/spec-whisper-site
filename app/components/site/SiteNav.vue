<script setup lang="ts">
import { navItems } from '~~/utils/constants'

const route = useRoute()
</script>

<template>
  <nav class="site-nav">
    <NuxtLink
      v-for="item in navItems"
      :key="item.to"
      :to="item.to"
      class="site-nav__item"
      :class="{ 'site-nav__item--active': route.path === item.to || (route.path.startsWith(`${item.to}/`) && item.to !== '/') }"
    >
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<style scoped>
.site-nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

.site-nav__item {
  padding: 9px 13px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.74);
  font-size: 13px;
}

.site-nav__item--active {
  background: #132e33;
  border-color: #132e33;
  color: #fff;
}
</style>
