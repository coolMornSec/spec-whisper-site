<script setup lang="ts">
defineProps<{
  docCount: number
  latestUpdated: string
}>()
</script>

<template>
  <section class="panel section-box">
    <div class="section-header">
      <h2>站点状态</h2>
      <p>只保留少量概览数据，避免首页变成长信息流。</p>
    </div>
    <div class="scroll-area section-content">
      <div class="card-list">
        <div class="simple-card">
          <small>文档总数</small>
          <strong>{{ docCount }}</strong>
          <p>当前由 Markdown 驱动。</p>
        </div>
        <div class="simple-card">
          <small>最近更新</small>
          <strong>{{ latestUpdated }}</strong>
          <p>首页仅展示概览，具体内容进入模块页承载。</p>
        </div>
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
