<script setup lang="ts">
const actions = useQuickActions()
</script>

<template>
  <section class="panel section-box">
    <div class="section-header">
      <h2>快捷入口</h2>
      <p>首页保持简洁，只提供高频起点。</p>
    </div>
    <div class="scroll-area section-content">
      <div class="card-list">
        <NuxtLink v-for="action in actions" :key="action.to" :to="action.to" class="simple-card">
          <strong>{{ action.label }}</strong>
          <p>{{ action.to }}</p>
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
