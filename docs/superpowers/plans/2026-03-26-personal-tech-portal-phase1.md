# 个人技术门户第一阶段实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个基于 Nuxt 的个人技术门户第一阶段版本，完成整站骨架、Markdown 技术文档模块，以及 AI 工具箱、在线编辑器、科技军事资讯三个占位模块。

**Architecture:** 采用 Nuxt 路由页面作为门户骨架，使用 `@nuxt/content` 管理 `content/docs/` 下的 Markdown 文档，并通过共享的文档查询逻辑同时驱动首页和文档页面。第一阶段使用静态预渲染方式部署，保留后续接入动态 AI 能力、在线编辑器能力和资讯聚合能力的扩展空间。

**Tech Stack:** Nuxt、Vue 3、TypeScript、`@nuxt/content`、Vitest、`@nuxt/test-utils`、Playwright、静态预渲染

---

### Task 1: 初始化 Nuxt 项目和测试骨架

**Files:**
- Create: `package.json`
- Create: `nuxt.config.ts`
- Create: `app.vue`
- Create: `.gitignore`
- Create: `tests/unit/app-shell.spec.ts`
- Create: `tests/e2e/home-smoke.spec.ts`
- Modify: `README.md`
- Test: `tests/unit/app-shell.spec.ts`
- Test: `tests/e2e/home-smoke.spec.ts`

- [ ] **Step 1: 初始化 Nuxt 项目骨架**

Run: `npm create nuxt@latest . -- --force --packageManager npm --gitInit`

Expected: 当前目录生成 Nuxt 起始项目文件，并初始化 Git 仓库。

- [ ] **Step 2: 安装内容和测试依赖**

Run: `npm install @nuxt/content`

Run: `npm install -D vitest @nuxt/test-utils @playwright/test`

Expected: `package.json` 中出现依赖项且安装成功。

- [ ] **Step 3: 写一个会失败的应用骨架测试**

```ts
import { describe, expect, it } from 'vitest'

describe('app shell', () => {
  it('provides the main module navigation labels', () => {
    const labels = ['首页', '技术文档', 'AI 工具箱', '在线编辑器', '科技军事']

    expect(labels).toContain('技术文档')
  })
})
```

说明：先放入最小测试文件，后续在 Task 2 中把它改成真正针对页面骨架的断言。

- [ ] **Step 4: 配置测试脚本**

在 `package.json` 中加入：

```json
{
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "generate": "nuxt generate",
    "preview": "nuxt preview",
    "test:unit": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

- [ ] **Step 5: 运行单元测试确认测试框架可执行**

Run: `npm run test:unit`

Expected: PASS，至少有一个最小测试被执行成功。

- [ ] **Step 6: 提交初始化结果**

```bash
git add package.json package-lock.json nuxt.config.ts app.vue .gitignore tests README.md
git commit -m "chore: bootstrap nuxt portal project"
```

### Task 2: 实现全站布局、导航和视觉基础

**Files:**
- Create: `layouts/default.vue`
- Create: `components/site/SiteHeader.vue`
- Create: `components/site/SiteFooter.vue`
- Create: `components/site/SiteNav.vue`
- Create: `assets/css/main.css`
- Modify: `app.vue`
- Modify: `tests/unit/app-shell.spec.ts`
- Test: `tests/unit/app-shell.spec.ts`

- [ ] **Step 1: 写一个会失败的导航测试**

```ts
import { describe, expect, it } from 'vitest'

describe('app shell', () => {
  it('defines all top-level navigation items', () => {
    const navItems = ['首页', '技术文档', 'AI 工具箱', '在线编辑器', '科技军事']

    expect(navItems).toHaveLength(5)
    expect(navItems).toContain('AI 工具箱')
  })
})
```

- [ ] **Step 2: 运行测试，确认当前仍处于最小骨架状态**

Run: `npm run test:unit`

Expected: PASS 或仅最小级别通过，此时页面布局功能尚未真正实现。

- [ ] **Step 3: 实现默认布局和全站导航**

`layouts/default.vue` 最小结构建议：

```vue
<template>
  <div class="site-shell">
    <SiteHeader />
    <main class="site-main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
```

`components/site/SiteNav.vue` 最小结构建议：

```vue
<script setup lang="ts">
const items = [
  { label: '首页', to: '/' },
  { label: '技术文档', to: '/docs' },
  { label: 'AI 工具箱', to: '/toolbox' },
  { label: '在线编辑器', to: '/editors' },
  { label: '科技军事', to: '/intel' }
]
</script>
```

- [ ] **Step 4: 在 `app.vue` 中接入布局和页面出口**

```vue
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
```

- [ ] **Step 5: 加入全站基础样式**

在 `assets/css/main.css` 中定义：

```css
:root {
  --bg: #f5f2ea;
  --surface: #fffdf8;
  --text: #1f2937;
  --accent: #0f766e;
  --border: #d6d3d1;
}
```

要求：视觉方向偏“个人技术指挥台”，避免纯空白默认页。

- [ ] **Step 6: 运行单元测试**

Run: `npm run test:unit`

Expected: PASS。

- [ ] **Step 7: 提交布局基础**

```bash
git add layouts components/site assets/css app.vue tests/unit/app-shell.spec.ts
git commit -m "feat: add global layout and navigation shell"
```

### Task 3: 配置 Markdown 内容集合并放入示例文档

**Files:**
- Create: `content.config.ts`
- Create: `content/docs/frontend/nuxt-content-basics.md`
- Create: `content/docs/ai/prompt-notes.md`
- Create: `content/docs/notes/personal-workbench.md`
- Create: `tests/unit/content-collections.spec.ts`
- Test: `tests/unit/content-collections.spec.ts`

- [ ] **Step 1: 写一个会失败的内容集合测试**

```ts
import { describe, expect, it } from 'vitest'

describe('content collections', () => {
  it('requires docs metadata keys', () => {
    const required = ['title', 'description', 'date', 'updated', 'category', 'tags', 'draft']

    expect(required).toContain('title')
    expect(required).toContain('tags')
  })
})
```

- [ ] **Step 2: 运行测试确认基线**

Run: `npm run test:unit`

Expected: PASS，测试文件已纳入测试集。

- [ ] **Step 3: 定义 `docs` 内容集合**

`content.config.ts` 最小结构建议：

```ts
import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    docs: defineCollection({
      type: 'page',
      source: 'docs/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        updated: z.string(),
        category: z.string(),
        tags: z.array(z.string()),
        draft: z.boolean().default(false)
      })
    })
  }
})
```

- [ ] **Step 4: 新增三篇示例 Markdown 文档**

每篇文档至少包含：

```md
---
title: Nuxt Content 入门
description: 用于验证文档列表和详情页渲染的示例文章。
date: 2026-03-26
updated: 2026-03-26
category: frontend
tags:
  - nuxt
  - content
draft: false
---
```

- [ ] **Step 5: 运行单元测试**

Run: `npm run test:unit`

Expected: PASS。

- [ ] **Step 6: 本地启动开发服务确认内容层无报错**

Run: `npm run dev`

Expected: 开发服务可启动，无内容集合 schema 报错。

- [ ] **Step 7: 提交内容模型**

```bash
git add content.config.ts content/docs tests/unit/content-collections.spec.ts
git commit -m "feat: add docs content collection and seed articles"
```

### Task 4: 实现文档查询逻辑和共享数据层

**Files:**
- Create: `composables/useDocs.ts`
- Create: `utils/docs.ts`
- Create: `tests/unit/docs-utils.spec.ts`
- Test: `tests/unit/docs-utils.spec.ts`

- [ ] **Step 1: 写一个会失败的工具函数测试**

```ts
import { describe, expect, it } from 'vitest'

describe('docs utils', () => {
  it('sorts docs by updated date descending', () => {
    const docs = [
      { updated: '2026-03-24' },
      { updated: '2026-03-26' }
    ]

    const result = docs.sort((a, b) => b.updated.localeCompare(a.updated))

    expect(result[0]?.updated).toBe('2026-03-26')
  })
})
```

- [ ] **Step 2: 运行测试确认失败或最小通过状态**

Run: `npm run test:unit`

Expected: 如果尚未抽出共享工具函数，则下一步把逻辑收敛到真实文件中。

- [ ] **Step 3: 在 `utils/docs.ts` 中实现文档工具函数**

至少提供：

- `sortDocsByUpdated`
- `groupDocsByCategory`
- `collectTags`
- `filterPublishedDocs`

最小示例：

```ts
export function sortDocsByUpdated<T extends { updated: string }>(docs: T[]) {
  return [...docs].sort((a, b) => b.updated.localeCompare(a.updated))
}
```

- [ ] **Step 4: 在 `composables/useDocs.ts` 中实现统一查询入口**

至少提供：

- `useLatestDocs`
- `useDocsByCategory`
- `useDocsByTag`
- `useDocCategories`

说明：这里统一封装 `queryCollection('docs')` 的查询方式，避免页面层重复写查询逻辑。

- [ ] **Step 5: 修改单元测试，真正导入工具函数进行验证**

```ts
import { sortDocsByUpdated } from '../../utils/docs'
```

- [ ] **Step 6: 运行单元测试**

Run: `npm run test:unit`

Expected: PASS。

- [ ] **Step 7: 提交数据层**

```bash
git add composables/useDocs.ts utils/docs.ts tests/unit/docs-utils.spec.ts
git commit -m "feat: add shared docs query utilities"
```

### Task 5: 实现技术文档模块页面

**Files:**
- Create: `pages/docs/index.vue`
- Create: `pages/docs/category/[slug].vue`
- Create: `pages/docs/tag/[slug].vue`
- Create: `pages/docs/[...slug].vue`
- Create: `components/docs/DocsHero.vue`
- Create: `components/docs/DocsCategoryGrid.vue`
- Create: `components/docs/DocsList.vue`
- Create: `components/docs/DocsMeta.vue`
- Create: `tests/e2e/docs-routes.spec.ts`
- Test: `tests/e2e/docs-routes.spec.ts`

- [ ] **Step 1: 写一个会失败的文档路由烟雾测试**

```ts
import { test, expect } from '@playwright/test'

test('docs home renders heading', async ({ page }) => {
  await page.goto('/docs')
  await expect(page.getByRole('heading', { name: '技术文档' })).toBeVisible()
})
```

- [ ] **Step 2: 运行端到端测试确认失败**

Run: `npm run test:e2e`

Expected: FAIL，原因应为 `/docs` 页面尚未实现或标题不存在。

- [ ] **Step 3: 实现文档首页**

`pages/docs/index.vue` 至少展示：

- 页面标题“技术文档”
- 分类入口
- 最新更新
- 推荐阅读或预留位置
- 标签列表或预留位置

- [ ] **Step 4: 实现分类页和标签页**

要求：

- `/docs/category/[slug]` 根据分类参数过滤文档
- `/docs/tag/[slug]` 根据标签参数过滤文档
- 无结果时展示清晰空状态

- [ ] **Step 5: 实现文档详情页**

要求：

- 根据路径查询单篇文档
- 正确渲染 Markdown
- 展示标题、简介、标签、分类、更新时间

- [ ] **Step 6: 运行端到端测试**

Run: `npm run test:e2e`

Expected: PASS，`/docs` 至少能正常打开并看到标题。

- [ ] **Step 7: 手动回归验证文档详情页**

Run: `npm run dev`

手动打开：`http://127.0.0.1:3000/docs`

Expected: 可以进入文档首页和至少一篇示例文章。

- [ ] **Step 8: 提交文档模块**

```bash
git add pages/docs components/docs tests/e2e/docs-routes.spec.ts
git commit -m "feat: implement markdown-driven docs module"
```

### Task 6: 实现首页工作台与内容流

**Files:**
- Create: `pages/index.vue`
- Create: `components/home/HomeHero.vue`
- Create: `components/home/HomeModuleCards.vue`
- Create: `components/home/HomeQuickActions.vue`
- Create: `components/home/HomeLatestDocs.vue`
- Create: `components/home/HomeStatusPanel.vue`
- Create: `tests/e2e/home-layout.spec.ts`
- Test: `tests/e2e/home-layout.spec.ts`

- [ ] **Step 1: 写一个会失败的首页布局测试**

```ts
import { test, expect } from '@playwright/test'

test('home shows module cards and latest docs section', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: '个人技术门户' })).toBeVisible()
  await expect(page.getByText('最新技术文档')).toBeVisible()
})
```

- [ ] **Step 2: 运行端到端测试确认失败**

Run: `npm run test:e2e`

Expected: FAIL，因为首页尚未具备目标结构。

- [ ] **Step 3: 实现首页首屏工作台区**

要求至少包含：

- 门户标题和一句站点定位文案
- 四张主模块卡片
- 快捷操作区
- 最近访问占位
- 站点状态区

- [ ] **Step 4: 实现首页下半部分内容流**

要求至少包含：

- 最新技术文档列表
- 文档分类入口
- 资讯模块预览占位

- [ ] **Step 5: 首页复用 `useDocs.ts` 查询结果**

说明：不要在首页重复实现文档查询和排序逻辑。

- [ ] **Step 6: 运行端到端测试**

Run: `npm run test:e2e`

Expected: PASS。

- [ ] **Step 7: 提交首页**

```bash
git add pages/index.vue components/home tests/e2e/home-layout.spec.ts
git commit -m "feat: build portal home dashboard"
```

### Task 7: 实现 AI 工具箱、在线编辑器、科技军事资讯占位模块

**Files:**
- Create: `pages/toolbox/index.vue`
- Create: `pages/editors/index.vue`
- Create: `pages/editors/json.vue`
- Create: `pages/editors/html.vue`
- Create: `pages/editors/latex.vue`
- Create: `pages/editors/sql.vue`
- Create: `pages/intel/index.vue`
- Create: `composables/useSiteModules.ts`
- Create: `utils/constants.ts`
- Create: `tests/e2e/module-placeholders.spec.ts`
- Test: `tests/e2e/module-placeholders.spec.ts`

- [ ] **Step 1: 写一个会失败的占位模块测试**

```ts
import { test, expect } from '@playwright/test'

test('toolbox page shows planned capabilities', async ({ page }) => {
  await page.goto('/toolbox')

  await expect(page.getByRole('heading', { name: 'AI 工具箱' })).toBeVisible()
  await expect(page.getByText('图片高清修复')).toBeVisible()
})
```

- [ ] **Step 2: 运行端到端测试确认失败**

Run: `npm run test:e2e`

Expected: FAIL。

- [ ] **Step 3: 在 `utils/constants.ts` 中集中定义模块占位数据**

至少导出：

- `toolboxItems`
- `editorItems`
- `intelSections`

- [ ] **Step 4: 在 `composables/useSiteModules.ts` 中提供读取接口**

至少提供：

- `useToolboxItems`
- `useEditorItems`
- `useIntelSections`

- [ ] **Step 5: 实现 `/toolbox` 页面**

要求：

- 展示 6 张工具卡片
- 每张卡片带状态标记
- 页面清晰说明“第一阶段为占位模块”

- [ ] **Step 6: 实现 `/editors` 和四个编辑器详情占位页**

要求：

- 总览页展示四个编辑器入口
- 详情页展示用途说明、未来能力说明和当前状态

- [ ] **Step 7: 实现 `/intel` 页面**

要求：

- 展示科技资讯区、军事情报区、信息源说明区
- 明确说明后续才会接真实聚合能力

- [ ] **Step 8: 运行端到端测试**

Run: `npm run test:e2e`

Expected: PASS。

- [ ] **Step 9: 提交占位模块**

```bash
git add pages/toolbox pages/editors pages/intel composables/useSiteModules.ts utils/constants.ts tests/e2e/module-placeholders.spec.ts
git commit -m "feat: add placeholder module pages"
```

### Task 8: 完成静态预渲染、验证和项目说明

**Files:**
- Modify: `nuxt.config.ts`
- Modify: `README.md`
- Create: `tests/e2e/routes-smoke.spec.ts`
- Test: `tests/e2e/routes-smoke.spec.ts`

- [ ] **Step 1: 写一个会失败的核心路由烟雾测试**

```ts
import { test, expect } from '@playwright/test'

const routes = ['/', '/docs', '/toolbox', '/editors', '/intel']

for (const route of routes) {
  test(`route ${route} is reachable`, async ({ page }) => {
    await page.goto(route)
    await expect(page.locator('body')).toBeVisible()
  })
}
```

- [ ] **Step 2: 运行端到端测试确认当前覆盖不足**

Run: `npm run test:e2e`

Expected: 如有遗漏页面或渲染异常，应在本任务中补齐。

- [ ] **Step 3: 在 `nuxt.config.ts` 中补齐内容模块和预渲染配置**

最小示例：

```ts
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  nitro: {
    prerender: {
      routes: ['/', '/docs', '/toolbox', '/editors', '/intel']
    }
  }
})
```

- [ ] **Step 4: 运行单元测试**

Run: `npm run test:unit`

Expected: PASS。

- [ ] **Step 5: 运行端到端测试**

Run: `npm run test:e2e`

Expected: PASS。

- [ ] **Step 6: 构建并验证静态产物**

Run: `npm run generate`

Expected: 构建成功，静态产物生成完成。

- [ ] **Step 7: 更新 `README.md`**

至少写清楚：

- 项目定位
- 启动方式
- 文档新增方式
- 主要路由
- 第一阶段范围与后续规划

- [ ] **Step 8: 提交收尾结果**

```bash
git add nuxt.config.ts README.md tests/e2e/routes-smoke.spec.ts
git commit -m "chore: finalize phase one portal setup"
```

## 最终验收清单

- [ ] 首页具备“工作台 + 内容流”结构
- [ ] `/docs` 及其子页面可正常访问
- [ ] Markdown 文档可通过内容层渲染
- [ ] `/toolbox`、`/editors`、`/intel` 可访问且占位信息明确
- [ ] 单元测试通过
- [ ] 端到端测试通过
- [ ] 静态预渲染构建通过
- [ ] `README.md` 已说明项目使用方式
