<script setup lang="ts">
import { toCategoryLabel, type DocItem } from '~~/utils/docs'

defineProps<{
  categories: Array<{
    slug: string
    count: number
    items: DocItem[]
  }>
}>()
</script>

<template>
  <div class="docs-category-grid">
    <NuxtLink
      v-for="category in categories"
      :key="category.slug"
      :to="`/docs/category/${category.slug}`"
      class="simple-card"
    >
      <small>CATEGORY</small>
      <strong>{{ toCategoryLabel(category.slug) }}</strong>
      <p>{{ category.count }} 篇文档</p>
    </NuxtLink>
  </div>
</template>

<style scoped>
.docs-category-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 720px) {
  .docs-category-grid {
    grid-template-columns: 1fr;
  }
}
</style>
