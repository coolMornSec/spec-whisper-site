---
title: Nuxt Content 入门
description: 用于验证文档列表和详情页渲染的示例文章。
date: 2026-03-26
updated: 2026-03-26
category: frontend
tags:
  - nuxt
  - content
  - markdown
draft: false
---

# 用 Nuxt Content 搭建文档模块

`Nuxt Content` 很适合个人技术门户的第一阶段，因为它能直接读取 `content/` 下的 Markdown 文件，把写作和站点展示拆开。

## 当前阶段目标

- 先把文档写作和站点结构跑通
- 首页只展示最新文档和分类入口
- 具体正文在文档模块页中阅读

## 为什么适合这个项目

1. 文档维护稳定，适合长期积累。
2. 可以通过 frontmatter 管理分类、标签和更新时间。
3. 后续要接搜索、目录和推荐内容时，扩展成本比较低。
