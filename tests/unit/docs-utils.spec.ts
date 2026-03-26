import { describe, expect, it } from 'vitest'

import { collectTags, deriveCategoryFromPath, filterPublishedDocs, groupDocsByCategory, normalizeDoc, sortDocsByUpdated } from '../../utils/docs'

describe('docs utils', () => {
  it('sorts docs by updated date descending', () => {
    const docs = [
      { updated: '2026-03-24' },
      { updated: '2026-03-26' }
    ]

    const result = sortDocsByUpdated(docs)

    expect(result[0]?.updated).toBe('2026-03-26')
  })

  it('filters draft documents out of published lists', () => {
    const docs = [
      { title: '公开', draft: false },
      { title: '草稿', draft: true }
    ]

    const result = filterPublishedDocs(docs)

    expect(result).toHaveLength(1)
    expect(result[0]?.title).toBe('公开')
  })

  it('groups docs by category and collects sorted tags', () => {
    const docs = [
      { category: 'frontend', tags: ['nuxt', 'content'] },
      { category: 'notes', tags: ['workflow'] },
      { category: 'frontend', tags: ['vue'] }
    ]

    const grouped = groupDocsByCategory(docs)
    const tags = collectTags(docs)

    expect(grouped.frontend).toHaveLength(2)
    expect(grouped.notes).toHaveLength(1)
    expect(tags).toEqual(['content', 'nuxt', 'vue', 'workflow'])
  })

  it('normalizes docs without frontmatter from file path', () => {
    const doc = normalizeDoc({
      path: '/docs/ai/AI概念理解',
      stem: 'AI概念理解'
    })

    expect(doc.title).toBe('AI概念理解')
    expect(doc.category).toBe('ai')
    expect(doc.tags).toContain('ai')
    expect(doc.description).toContain('自动纳入站点')
    expect(deriveCategoryFromPath('/docs/Linux/WSL')).toBe('Linux')
  })
})
