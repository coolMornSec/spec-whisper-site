<script setup lang="ts">
const code = `{
  "title": "JSON 编辑器",
  "status": "占位阶段",
  "nextSteps": ["格式化", "校验", "结构预览"]
}`

useHead({
  title: 'JSON 编辑器'
})
</script>

<template>
  <section class="editor-page">
    <div class="section-header">
      <div class="eyebrow">EDITOR DETAIL / PLACEHOLDER</div>
      <p class="page-description">
        当前只保留统一工作区骨架，后续会接入格式化、校验、预览和导出能力；现在的页面只负责承载布局和内部滚动。
      </p>
    </div>

    <EditorWorkspace
      title="JSON 编辑器"
      subtitle="当前是 JSON 详情页的占位工作区，后续会接入格式化、校验、结构预览和结果导出。"
      language="JSON"
      :code="code"
    />
  </section>
</template>

<style scoped>
.editor-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
}
</style>
