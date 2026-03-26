import { expect, test } from '@playwright/test'

test('docs home renders heading', async ({ page }) => {
  await page.goto('/docs')

  await expect(page.locator('main').getByRole('heading', { name: '技术文档', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /Nuxt Content 入门/ })).toBeVisible()
})

test('docs detail renders markdown content', async ({ page }) => {
  await page.goto('/docs/frontend/nuxt-content-basics')

  await expect(page.getByRole('heading', { name: 'Nuxt Content 入门' })).toBeVisible()
  await expect(page.getByText('用 Nuxt Content 搭建文档模块')).toBeVisible()
})
