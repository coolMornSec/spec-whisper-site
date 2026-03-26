<script setup lang="ts">
import { toCategoryLabel } from '~~/utils/docs'

const route = useRoute()
const slugParts = computed(() => {
  const value = route.params.slug
  return Array.isArray(value) ? value : [String(value || '')]
})
const docPath = computed(() => `/docs/${slugParts.value.join('/')}`)
const { data: doc } = await useDocByPath(docPath.value)

if (!doc.value) {
  throw createError({
    statusCode: 404,
    statusMessage: '文档不存在'
  })
}

const tocLinks = computed(() => doc.value?.body?.toc?.links ?? [])
</script>

<template>
  <section class="workspace-grid docs docs-shell">
    <aside class="panel scroll-area">
      <DocsHero />
    </aside>

    <main class="panel scroll-area docs-main">
      <div class="section-header">
        <h2>{{ doc?.title }}</h2>
        <p>{{ doc?.description }}</p>
      </div>
      <div class="section-content docs-detail">
        <DocsMeta v-if="doc" :doc="doc" />
        <ContentRenderer v-if="doc" :value="doc" class="content-prose" />
      </div>
    </main>

    <aside class="panel scroll-area docs-right-rail">
      <div class="section-header">
        <h2>文档导航</h2>
        <p>这里展示当前文章的目录和回到列表的入口。</p>
      </div>
      <div class="section-content docs-toc">
        <NuxtLink v-if="doc" :to="`/docs/category/${doc.category}`" class="ghost-chip">
          返回 {{ toCategoryLabel(doc.category) }}
        </NuxtLink>
        <a v-for="link in tocLinks" :key="link.id" :href="`#${link.id}`" class="ghost-chip">
          {{ link.text }}
        </a>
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

.docs-detail {
  display: grid;
  gap: 18px;
  padding: 20px;
}

.docs-toc {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
</style>
