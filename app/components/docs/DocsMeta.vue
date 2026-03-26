<script setup lang="ts">
import { toCategoryLabel, type DocItem } from '~~/utils/docs'

defineProps<{
  doc: DocItem
}>()
</script>

<template>
  <div class="docs-meta">
    <span class="tag-pill">{{ toCategoryLabel(doc.category) }}</span>
    <span class="tag-pill">updated: {{ doc.updated }}</span>
    <span v-for="tag in doc.tags" :key="tag" class="tag-pill">#{{ tag }}</span>
  </div>
</template>

<style scoped>
.docs-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
