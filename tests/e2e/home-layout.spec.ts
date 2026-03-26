import { expect, test } from '@playwright/test'

test('home shows module cards and latest docs section', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: '个人技术门户' })).toBeVisible()
  await expect(page.getByText('最新技术文档')).toBeVisible()
  await expect(page.locator('main').getByRole('link', { name: /AI 工具箱/ })).toBeVisible()
})
