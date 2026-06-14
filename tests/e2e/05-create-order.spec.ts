import { test, expect } from '@playwright/test'

async function loginAsAdmin(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await page.getByRole('option', { name: 'Admin' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/admin/dashboard')
}

function getFutureDate() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

function getPastDate() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

test.describe('Create Cleaning Order', () => {
  test('shows the new order form with apartment dropdown and date/time fields', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/orders/new')
    await expect(page.getByLabel('Apartment')).toBeVisible()
    await expect(page.getByLabel('Date')).toBeVisible()
    await expect(page.getByLabel('Time')).toBeVisible()
    await expect(page.getByLabel('Notes (optional)')).toBeVisible()
  })

  test('apartment dropdown only shows active apartments', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/orders/new')
    await page.getByLabel('Apartment').click()
    const options = page.getByRole('option')
    await expect(options.first()).toBeVisible()
    const count = await options.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < count; i++) {
      await expect(options.nth(i)).not.toHaveText(/Inactive/i)
    }
  })

  test('shows date error when submitting with a past date', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/orders/new')
    await page.getByLabel('Apartment').click()
    await page.getByRole('option').first().click()
    await page.getByLabel('Date').fill(getPastDate())
    await page.getByLabel('Time').fill('10:00')
    await page.getByRole('button', { name: 'Create Cleaning Order' }).click()
    await expect(page.getByText('Date must be today or in the future')).toBeVisible()
  })

  test('creates order and redirects to order detail page', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/orders/new')
    await page.getByLabel('Apartment').click()
    await page.getByRole('option').first().click()
    await page.getByLabel('Date').fill(getFutureDate())
    await page.getByLabel('Time').fill('10:00')
    await page.getByRole('button', { name: 'Create Cleaning Order' }).click()
    await expect(page).toHaveURL(/\/admin\/orders\/[^/]+$/)
    await expect(page.getByText('Created', { exact: true })).toBeVisible()
    await expect(page.getByText('Not assigned')).toBeVisible()
  })

  test('created order appears in Upcoming Cleanings on the admin dashboard', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/orders/new')
    await page.getByLabel('Apartment').click()
    await page.getByRole('option').first().click()
    await page.getByLabel('Date').fill(getFutureDate())
    await page.getByLabel('Time').fill('14:00')
    await page.getByLabel('Notes (optional)').fill('E2E test order')
    await page.getByRole('button', { name: 'Create Cleaning Order' }).click()
    await expect(page).toHaveURL(/\/admin\/orders\/[^/]+$/)

    await page.goto('/admin/dashboard')
    await expect(page.getByText('Upcoming Cleanings', { exact: true })).toBeVisible()
    const list = page.locator('ul li')
    await expect(list.first()).toBeVisible()
  })
})
