<script setup lang="ts">
const route = useRoute()

const title = computed(() => {
  if (route.path.startsWith('/docs')) return '技术文档'
  if (route.path.startsWith('/toolbox')) return 'AI 工具箱'
  if (route.path.startsWith('/editors')) return '在线编辑器'
  if (route.path.startsWith('/intel')) return '科技军事'
  return '个人技术门户'
})

const subtitle = computed(() => {
  if (route.path.startsWith('/docs')) return '正文内容在模块页中内部滚动，首页只保留总览入口。'
  if (route.path.startsWith('/toolbox')) return '工具能力后续逐步接入，当前阶段先固定结构与入口。'
  if (route.path.startsWith('/editors')) return '编辑器总览与详情分离，避免首页承载过多信息。'
  if (route.path.startsWith('/intel')) return '先把资讯聚合框架搭好，真实采集能力后续补齐。'
  return '首页保持一屏极简，总览入口固定，具体内容下沉到各模块页。'
})
</script>

<template>
  <header class="panel sticky-nav site-header">
    <div class="site-header__brand">
      <div class="site-header__logo">TP</div>
      <div>
        <h1>{{ title }}</h1>
        <p>{{ subtitle }}</p>
      </div>
    </div>
    <SiteNav />
  </header>
</template>

<style scoped>
.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
}

.site-header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.site-header__logo {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
}

.site-header h1 {
  margin: 0;
  font-size: 18px;
}

.site-header p {
  margin: 3px 0 0;
  font-size: 12px;
  color: var(--muted);
}

@media (max-width: 1120px) {
  .site-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
