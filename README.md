# 个人技术门户

这是一个基于 `Nuxt 4` 和 `@nuxt/content` 的个人技术门户第一阶段实现。当前目标是先把整站骨架、Markdown 文档系统和三个占位模块搭起来，保证首页简洁、一屏总览，具体内容在模块页内部滚动展示。

## 第一阶段范围

- 首页工作台：一屏展示模块入口、快捷入口、文档概览和站点状态
- 技术文档：基于 Markdown 的分类、标签和详情页
- AI 工具箱：占位模块页，保留后续能力接入口
- 在线编辑器：总览页和四个编辑器详情占位页
- 科技军事：资讯聚合框架页，后续再接真实数据能力

## 启动方式

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

用于 Playwright 本地测试的固定端口开发命令：

```bash
npm run dev:test
```

## 测试与构建

运行单元测试：

```bash
npm run test:unit
```

运行端到端测试：

```bash
npm run test:e2e
```

生成静态产物：

```bash
npm run generate
```

## 文档新增方式

文档统一放在 `content/docs/` 目录下，推荐按主题分目录管理，例如：

```text
content/docs/
├─ frontend/
├─ ai/
└─ notes/
```

每篇 Markdown 文档需要包含以下 frontmatter 字段：

```md
---
title: 文档标题
description: 简介
date: 2026-03-26
updated: 2026-03-26
category: frontend
tags:
  - nuxt
  - content
draft: false
---
```

## 主要路由

- `/`：首页工作台
- `/docs`：技术文档首页
- `/docs/category/[slug]`：分类页
- `/docs/tag/[slug]`：标签页
- `/docs/[...slug]`：文档详情页
- `/toolbox`：AI 工具箱占位页
- `/editors`：在线编辑器总览页
- `/editors/json`、`/editors/html`、`/editors/latex`、`/editors/sql`：编辑器详情占位页
- `/intel`：科技军事资讯框架页

## 后续规划

- 为 AI 工具箱接入真实模型和图像处理能力
- 为在线编辑器补充格式化、校验、预览和执行能力
- 为科技军事模块接入 RSS、API 或抓取后的聚合能力
- 增加公开/私有内容区分、登录和权限控制
