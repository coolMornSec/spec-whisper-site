import { describe, expect, it } from 'vitest'

import { navItems } from '../../utils/constants'

describe('app shell', () => {
  it('defines all top-level navigation items', () => {
    const labels = navItems.map(item => item.label)

    expect(labels).toEqual(['首页', '技术文档', 'AI 工具箱', '在线编辑器', '科技军事'])
  })
})
