<script setup lang="ts">
const code = `\\[
E = mc^2
\\]

\\text{LaTeX 编辑器后续会支持公式输入与渲染预览。}`

useHead({
  title: 'LaTeX 编辑器'
})
</script>

<template>
  <section class="editor-page">
    <div class="section-header">
      <div class="eyebrow">EDITOR DETAIL / PLACEHOLDER</div>
      <p class="page-description">
        当前页先占住公式编辑与说明区域，后续再补公式渲染、导出和常用模板能力。
      </p>
    </div>

    <EditorWorkspace
      title="LaTeX 编辑器"
      subtitle="当前是 LaTeX 详情页的占位工作区，后续会接入公式输入、渲染预览和导出能力。"
      language="LaTeX"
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
