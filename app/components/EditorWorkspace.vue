<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  language: string
  code: string
}>()
</script>

<template>
  <section class="panel" style="display: flex; flex-direction: column; min-height: 0;">
    <div class="content-hero">
      <div class="eyebrow">EDITOR DETAIL / INTERNAL WORKSPACE</div>
      <h2 class="page-title">{{ title }}</h2>
      <p class="page-description">{{ subtitle }}</p>
    </div>
    <div class="scroll-area" style="padding: 14px;">
      <div class="editor-layout">
        <section class="editor-pane">
          <div class="editor-pane__header">
            <span>{{ language }} Editor</span>
            <span class="status-badge olive">预留中</span>
          </div>
          <pre class="editor-pane__code"><code v-html="code" /></pre>
        </section>

        <section class="editor-pane">
          <div class="editor-pane__header">
            <span>能力说明</span>
            <span>右侧辅助区</span>
          </div>
          <div class="card-list" style="padding: 18px;">
            <div class="simple-card">
              <small>FUTURE FEATURE</small>
              <strong>格式化与校验</strong>
              <p>后续支持一键格式化、错误定位和结构校验。</p>
            </div>
            <div class="simple-card">
              <small>FUTURE FEATURE</small>
              <strong>结果预览</strong>
              <p>后续加入预览面板、复制导出和结果区展示。</p>
            </div>
            <div class="simple-card">
              <small>LAYOUT RULE</small>
              <strong>模块页内部滚动</strong>
              <p>长内容、编辑区域和说明区域都在当前模块页内处理，不回流到首页。</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.content-hero {
  padding: 20px 20px 16px;
  border-bottom: 1px solid var(--line);
  background:
    linear-gradient(135deg, rgba(21, 94, 99, 0.06), transparent 60%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.82), rgba(255, 252, 246, 0.92));
}

.editor-layout {
  display: grid;
  grid-template-columns: 1fr 0.9fr;
  gap: 14px;
}

.editor-pane {
  min-height: 420px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.86);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.editor-pane__header {
  padding: 12px 14px;
  border-bottom: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--muted);
  background: rgba(248, 246, 242, 0.9);
}

.editor-pane__code {
  margin: 0;
  flex: 1;
  padding: 18px;
  background: #172026;
  color: #eff5f5;
  font-family: Consolas, "SFMono-Regular", monospace;
  font-size: 13px;
  line-height: 1.8;
  overflow: auto;
}

@media (max-width: 980px) {
  .editor-layout {
    grid-template-columns: 1fr;
  }
}
</style>
