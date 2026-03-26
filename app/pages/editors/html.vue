<script setup lang="ts">
const code = `<section class="preview-card">
  <h1>HTML 编辑器</h1>
  <p>后续补源码编辑与预览分栏。</p>
</section>`

useHead({
  title: 'HTML 编辑器'
})
</script>

<template>
  <section class="editor-page">
    <div class="section-header">
      <div class="eyebrow">EDITOR DETAIL / PLACEHOLDER</div>
      <p class="page-description">
        当前页先固定源码区和说明区的工作台结构，后续再补实时预览、格式整理和片段导出能力。
      </p>
    </div>

    <EditorWorkspace
      title="HTML 编辑器"
      subtitle="当前是 HTML 详情页的占位工作区，后续会接入源码编辑、预览分栏和结构整理。"
      language="HTML"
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
