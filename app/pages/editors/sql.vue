<script setup lang="ts">
const code = `SELECT id, title, updated_at
FROM docs
WHERE draft = false
ORDER BY updated_at DESC;`

useHead({
  title: 'SQL 编辑器'
})
</script>

<template>
  <section class="editor-page">
    <div class="section-header">
      <div class="eyebrow">EDITOR DETAIL / PLACEHOLDER</div>
      <p class="page-description">
        当前页先承载查询编辑的工作台布局，后续再接格式化、语法高亮和结果表格展示能力。
      </p>
    </div>

    <EditorWorkspace
      title="SQL 编辑器"
      subtitle="当前是 SQL 详情页的占位工作区，后续会接入查询编辑、格式化与结果展示。"
      language="SQL"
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
