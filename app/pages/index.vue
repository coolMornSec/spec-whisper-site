<script setup lang="ts">
const [{ data: latestDocs }, { data: categories }, { data: allDocs }] = await Promise.all([
  useLatestDocs(3),
  useDocCategories(),
  useAllDocs()
])

const docCount = computed(() => allDocs.value?.length ?? 0)
const latestUpdated = computed(() => latestDocs.value?.[0]?.updated ?? '暂无更新')
</script>

<template>
  <section class="page-grid one-screen home-page">
    <div class="page-grid home-page__left">
      <HomeHero />
      <div class="home-page__bottom">
        <HomeQuickActions />
        <HomeLatestDocs :docs="latestDocs || []" />
      </div>
    </div>

    <div class="page-grid home-page__right">
      <HomeModuleCards />
      <HomeStatusPanel :doc-count="docCount" :latest-updated="latestUpdated" />

      <section class="panel section-box">
        <div class="section-header">
          <h2>文档分类</h2>
          <p>分类页负责承载完整列表，首页只保留快速入口。</p>
        </div>
        <div class="scroll-area section-content">
          <DocsCategoryGrid :categories="categories || []" />
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.home-page {
  height: 100%;
}

.home-page__left,
.home-page__right {
  min-height: 0;
}

.home-page__bottom {
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  gap: 16px;
  min-height: 0;
}

.section-box {
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.section-content {
  padding: 14px;
}

@media (max-width: 1120px) {
  .home-page__bottom {
    grid-template-columns: 1fr;
  }
}
</style>
