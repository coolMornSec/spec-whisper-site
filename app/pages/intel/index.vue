<script setup lang="ts">
const intelSections = useIntelSections()

useHead({
  title: '科技情报中心'
})
</script>

<template>
  <section class="panel module-page">
    <div class="section-header">
      <div class="eyebrow">INTEL / OVERVIEW</div>
      <h1 class="page-title">科技情报中心</h1>
      <p class="page-description">
        这里先展示科技资讯区、军事情报区和信息源说明区，后续才接真实的聚合、去重、时间线和更新提醒能力。
      </p>
    </div>

    <div class="workspace-grid modules module-page__body">
      <aside class="module-page__intro">
        <div class="empty-state">
          当前情报页只负责说明分区和内容边界，不做实时抓取。等后续接入真实采集能力后，再补来源归档、关键词追踪和订阅提醒。
        </div>

        <div class="module-page__status">
          <span class="status-badge warn">科技资讯区</span>
          <span class="status-badge slate">军事情报区</span>
          <span class="status-badge olive">信息源说明区</span>
        </div>
      </aside>

      <div class="scroll-area module-page__scroll">
        <div class="card-list">
          <article v-for="section in intelSections" :key="section.title" class="simple-card">
            <small>INTEL SECTION</small>
            <strong>{{ section.title }}</strong>
            <p>{{ section.description }}</p>
            <div class="module-page__card-footer">
              <span class="status-badge slate">{{ section.status }}</span>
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
