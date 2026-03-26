<script setup lang="ts">
const toolboxItems = useToolboxItems()

useHead({
  title: 'AI 工具箱'
})

function badgeClass(status: string) {
  if (status.includes('规划')) return 'warn'
  if (status.includes('预留')) return 'olive'
  return ''
}
</script>

<template>
  <section class="panel module-page">
    <div class="section-header">
      <div class="eyebrow">TOOLBOX / PLACEHOLDER</div>
      <h1 class="page-title">AI 工具箱</h1>
      <p class="page-description">
        第一阶段先把工具箱的结构、入口和卡片分区固定下来。真实的图像处理、问答、推荐和翻译能力会在后续逐步接入。
      </p>
    </div>

    <div class="workspace-grid modules module-page__body">
      <aside class="module-page__intro">
        <div class="empty-state">
          当前页面为占位模块，用来承载工具目录、状态和后续接入说明。这样后面补真实能力时，只需要替换卡片内部实现，不需要改整页结构。
        </div>

        <div class="module-page__status">
          <span class="status-badge warn">第一阶段为占位模块</span>
          <span class="status-badge slate">固定 6 个工具入口</span>
          <span class="status-badge olive">页面内部滚动</span>
        </div>
      </aside>

      <div class="scroll-area module-page__scroll">
        <div class="card-list">
          <article v-for="item in toolboxItems" :key="item.name" class="simple-card">
            <small>{{ item.group }}</small>
            <strong>{{ item.name }}</strong>
            <p>{{ item.description }}</p>
            <div class="module-page__card-footer">
              <span class="status-badge" :class="badgeClass(item.status)">{{ item.status }}</span>
            </div>
          </article>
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
