<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { data: docs } = await useDocsByTag(slug.value)
</script>

<template>
  <section class="workspace-grid docs docs-shell">
    <aside class="panel scroll-area">
      <DocsHero />
    </aside>

    <main class="panel scroll-area docs-main">
      <div class="section-header">
        <h2>#{{ slug }}</h2>
        <p>标签页用于跨分类聚合同类内容，适合快速回看某个主题。</p>
      </div>
      <div class="section-content">
        <DocsList v-if="docs?.length" :docs="docs" />
        <div v-else class="empty-state">当前标签下还没有可展示的文档。</div>
      </div>
    </main>

    <aside class="panel scroll-area docs-right-rail">
      <div class="section-header">
        <h2>标签说明</h2>
        <p>标签比分类更灵活，用来连接跨主题的笔记。</p>
      </div>
    </aside>
  </section>
</template>

<style scoped>
.docs-shell {
  height: 100%;
}

.docs-main,
.docs-right-rail {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.section-content {
  padding: 18px;
}
</style>
