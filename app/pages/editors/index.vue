<script setup lang="ts">
const editorItems = useEditorItems()

useHead({
  title: '在线编辑器'
})
</script>

<template>
  <section class="panel module-page">
    <div class="section-header">
      <div class="eyebrow">EDITORS / OVERVIEW</div>
      <h1 class="page-title">在线编辑器</h1>
      <p class="page-description">
        当前阶段先保留 4 个编辑器入口，后续再分别接入 JSON、HTML、LaTeX 和 SQL 的格式化、校验、预览与导出能力。
      </p>
    </div>

    <div class="workspace-grid modules module-page__body">
      <aside class="module-page__intro">
        <div class="empty-state">
          总览页负责统一入口和工作区风格，具体编辑功能在详情页承载。第一阶段不做在线执行和复杂协作，只把结构搭稳。
        </div>

        <div class="module-page__status">
          <span class="status-badge warn">4 个编辑器入口</span>
          <span class="status-badge slate">统一工作区风格</span>
          <span class="status-badge olive">模块页内部滚动</span>
        </div>
      </aside>

      <div class="scroll-area module-page__scroll">
        <div class="card-list">
          <NuxtLink
            v-for="item in editorItems"
            :key="item.slug"
            :to="`/editors/${item.slug}`"
            class="simple-card module-page__editor-card"
          >
            <small>{{ item.slug.toUpperCase() }}</small>
            <strong>{{ item.name }}</strong>
            <p>{{ item.description }}</p>
            <div class="module-page__card-footer">
              <span class="status-badge olive">{{ item.status }}</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.module-page {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.module-page__body {
  padding: 16px;
  min-height: 0;
}

.module-page__intro {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.module-page__status {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.module-page__scroll {
  min-height: 0;
}

.module-page__editor-card {
  display: block;
}

.module-page__card-footer {
  margin-top: 12px;
  display: flex;
  justify-content: flex-start;
}

@media (max-width: 1120px) {
  .module-page__body {
    padding: 14px;
  }
}
</style>
