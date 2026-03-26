<script setup lang="ts">
import { toCategoryLabel, type DocItem } from '~~/utils/docs'

defineProps<{
  docs: DocItem[]
}>()
</script>

<template>
  <section class="panel section-box">
    <div class="section-header">
      <h2>最新技术文档</h2>
      <p>首页只展示少量最近内容，正文请进入文档模块阅读。</p>
    </div>
    <div class="scroll-area section-content">
      <div class="card-list">
        <NuxtLink v-for="doc in docs" :key="doc.path" :to="doc.path" class="simple-card">
          <small>{{ toCategoryLabel(doc.category) }} / {{ doc.updated }}</small>
          <h3>{{ doc.title }}</h3>
          <p>{{ doc.description }}</p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-box {
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.section-content {
  padding: 14px;
}
</style>
