<script setup lang="ts">
const [{ data: categories }, { data: latestDocs }, { data: tags }] = await Promise.all([
  useDocCategories(),
  useLatestDocs(6),
  useDocTags()
])
</script>

<template>
  <section class="workspace-grid docs docs-shell">
    <aside class="panel scroll-area">
      <DocsHero />
      <div class="section-content">
        <div class="section-header docs-side-header">
          <h2>分类入口</h2>
          <p>先按主题浏览，再进入对应分类页。</p>
        </div>
        <DocsCategoryGrid :categories="categories || []" />
      </div>
    </aside>

    <main class="panel scroll-area docs-main">
      <div class="section-header">
        <h2>技术文档</h2>
        <p>当前阶段先由 Markdown 驱动内容沉淀，支持分类和标签浏览。</p>
      </div>
      <div class="section-content">
        <DocsList :docs="latestDocs || []" />
      </div>
    </main>

    <aside class="panel scroll-area docs-right-rail">
      <div class="section-header">
        <h2>标签导航</h2>
        <p>标签作为跨分类入口，帮助快速聚合相关笔记。</p>
      </div>
      <div class="section-content docs-rail-tags">
        <NuxtLink v-for="tag in tags || []" :key="tag" :to="`/docs/tag/${tag}`" class="tag-pill">
          #{{ tag }}
        </NuxtLink>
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

.docs-side-header {
  padding-left: 0;
  padding-right: 0;
}

.docs-rail-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-content: start;
}

.section-content {
  padding: 18px;
}
</style>
