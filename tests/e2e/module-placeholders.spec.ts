import { expect, test } from '@playwright/test'

test.describe('模块占位页', () => {
  test('/toolbox 展示占位说明和 6 张工具卡片', async ({ page }) => {
    await page.goto('/toolbox')

    await expect(page.locator('main').getByRole('heading', { name: 'AI 工具箱' })).toBeVisible()
    await expect(page.getByText('第一阶段为占位模块')).toBeVisible()
    await expect(page.locator('main .simple-card')).toHaveCount(6)
  })

  test('/editors 展示 4 个编辑器入口', async ({ page }) => {
    await page.goto('/editors')

    await expect(page.locator('main').getByRole('heading', { name: '在线编辑器' })).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: 'JSON' }).first()).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: 'HTML' }).first()).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: 'LaTeX' }).first()).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: 'SQL' }).first()).toBeVisible()
    await expect(page.locator('main .simple-card')).toHaveCount(4)
  })

  test('/intel 展示三个情报分区和接入说明', async ({ page }) => {
    await page.goto('/intel')

    await expect(page.locator('main').getByRole('heading', { name: '科技情报中心' })).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: '科技资讯区' }).first()).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: '军事情报区' }).first()).toBeVisible()
    await expect(page.locator('main .simple-card').filter({ hasText: '信息源说明' }).first()).toBeVisible()
    await expect(page.locator('main').getByText('后续才接真实的聚合')).toBeVisible()
    await expect(page.locator('main .simple-card')).toHaveCount(3)
  })
})
