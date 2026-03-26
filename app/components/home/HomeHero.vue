<template>
  <section class="panel home-hero">
    <div class="eyebrow">ONE SCREEN / MINIMAL HOME</div>
    <h2>首页只保留方向感与入口，<br>不承载具体内容。</h2>
    <p class="page-description">
      这一版首页只负责一屏展示站点定位、模块入口和少量状态信息。具体文档、工具详情、编辑器内容、资讯列表都进入对应模块页后再展开，对应页面内部滚动，顶部导航始终保持 sticky。
    </p>

    <div class="home-hero__metrics">
      <div class="simple-card">
        <small>当前阶段</small>
        <strong>Phase 1</strong>
        <p>先搭门户骨架</p>
      </div>
      <div class="simple-card">
        <small>核心模块</small>
        <strong>Docs</strong>
        <p>文档先完整可用</p>
      </div>
      <div class="simple-card">
        <small>交互原则</small>
        <strong>Sticky Nav</strong>
        <p>内页内部滚动</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  padding: 28px;
  display: grid;
  gap: 14px;
  background:
    linear-gradient(135deg, rgba(21, 94, 99, 0.06), transparent 58%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.82), rgba(255, 252, 246, 0.92));
}

.home-hero h2 {
  margin: 0;
  font-size: 54px;
  line-height: 1.02;
  letter-spacing: -0.04em;
  max-width: 720px;
}

.home-hero__metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 10px;
}

@media (max-width: 720px) {
  .home-hero h2 {
    font-size: 38px;
  }

  .home-hero__metrics {
    grid-template-columns: 1fr;
  }
}
</style>
