<script setup lang="ts">
import { toCategoryLabel } from '~~/utils/docs'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { data: docs } = await useDocsByCategory(slug.value)
</script>

<template>
  <section class="workspace-grid docs docs-shell">
    <aside class="panel scroll-area">
      <DocsHero />
    </aside>

    <main class="panel scroll-area docs-main">
      <div class="section-header">
        <h2>{{ toCategoryLabel(slug) }}</h2>
        <p>分类页集中展示同一主题下的文档内容。</p>
      </div>
      <div class="section-content">
        <DocsList v-if="docs?.length" :docs="docs" />
        <div v-else class="empty-state">当前分类下还没有可展示的文档。</div>
      </div>
    </main>

    <aside class="panel scroll-area docs-right-rail">
      <div class="section-header">
        <h2>分类说明</h2>
        <p>分类用于承载完整阅读列表，首页只做入口与概览。</p>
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
