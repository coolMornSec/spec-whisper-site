<template>
  <footer class="site-footer">
    <span>个人技术门户 / 第一阶段</span>
    <span>首页只做总览，模块页承载内容并内部滚动</span>
  </footer>
</template>

<style scoped>
.site-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: var(--muted);
  font-size: 12px;
  padding: 0 4px;
}

@media (max-width: 720px) {
  .site-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
