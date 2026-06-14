import { test, expect } from '@playwright/test'

async function loginAsEmployee(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await expect(page.getByRole('option', { name: 'Employee' })).toBeVisible()
  await page.getByRole('option', { name: 'Employee' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/employee/dashboard')
}

test.describe('Employee Dashboard', () => {
  test.beforeAll(async ({ browser }) => {
    // Pre-warm the employee dashboard route so Next.js module compilation
    // does not race with the in-memory store during the actual tests.
    const page = await browser.newPage()
    await loginAsEmployee(page)
    await page.waitForLoadState('networkidle')
    await page.close()
  })

  test.beforeEach(async ({ page }) => {
    const ordersLoaded = page.waitForResponse(
      (r) => r.url().includes('/api/orders?employeeId=') && r.status() === 200,
    )
    await loginAsEmployee(page)
    await ordersLoaded
  })

  test('shows employee name in header', async ({ page }) => {
    await expect(page.getByTestId('employee-name')).toBeVisible()
    await expect(page.getByTestId('employee-name')).toHaveText('Maria Cleaner')
  })

  test('allocated order appears in "My Cleanings" section', async ({ page }) => {
    const myCleaningsSection = page.getByTestId('section-my-cleanings')
    await expect(myCleaningsSection).toBeVisible()
    await expect(myCleaningsSection.getByTestId('status-badge-ALLOCATED').first()).toBeVisible({ timeout: 10000 })
  })

  test('"In Review" section shows empty state when no orders awaiting approval', async ({ page }) => {
    const inReviewSection = page.getByTestId('section-in-review')
    await expect(inReviewSection).toBeVisible()
    await expect(inReviewSection.getByTestId('empty-message')).toBeVisible({ timeout: 10000 })
    await expect(inReviewSection.getByTestId('empty-message')).toHaveText('No orders awaiting approval.')
  })

  test('each section shows empty state when employee has no orders', async ({ page }) => {
    await page.route('/api/orders*', (route) => route.fulfill({ json: [] }))
    await page.reload()
    await page.waitForLoadState('networkidle')

    await expect(page.getByTestId('section-my-cleanings').getByTestId('empty-message')).toBeVisible()
    await expect(page.getByTestId('section-in-review').getByTestId('empty-message')).toBeVisible()
    await expect(page.getByTestId('section-history').getByTestId('empty-message')).toBeVisible()
  })

  test('"Open" link navigates to /employee/orders/[id]', async ({ page }) => {
    const myCleaningsSection = page.getByTestId('section-my-cleanings')
    await expect(myCleaningsSection.getByRole('link', { name: 'Open' }).first()).toBeVisible({ timeout: 10000 })
    await myCleaningsSection.getByRole('link', { name: 'Open' }).first().click()
    await expect(page).toHaveURL(/\/employee\/orders\//)
  })
})
