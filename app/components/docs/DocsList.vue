<script setup lang="ts">
import { toCategoryLabel, type DocItem } from '~~/utils/docs'

defineProps<{
  docs: DocItem[]
}>()
</script>

<template>
  <div class="card-list">
    <NuxtLink v-for="doc in docs" :key="doc.path" :to="doc.path" class="simple-card">
      <small>{{ toCategoryLabel(doc.category) }} / {{ doc.updated }}</small>
      <h3>{{ doc.title }}</h3>
      <p>{{ doc.description }}</p>
      <div class="docs-list__tags">
        <span v-for="tag in doc.tags" :key="tag" class="tag-pill">#{{ tag }}</span>
      </div>
    </NuxtLink>
  </div>
</template>

<style scoped>
.docs-list__tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}
</style>
