import { expect, test } from '@playwright/test'

const routes = ['/', '/docs', '/toolbox', '/editors', '/intel']

for (const route of routes) {
  test(`route ${route} is reachable`, async ({ page }) => {
    await page.goto(route)
    await expect(page.locator('body')).toBeVisible()
  })
}
