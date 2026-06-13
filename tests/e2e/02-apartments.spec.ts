import { test, expect } from '@playwright/test'

async function loginAsAdmin(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await page.getByRole('option', { name: 'Admin' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/admin/dashboard')
}

test.describe('Apartments — CRUD', () => {
  test('shows apartments table with mock data', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/apartments')
    await expect(page.getByText('Ocean View Suite')).toBeVisible()
    await expect(page.getByText('Downtown Loft')).toBeVisible()
    await expect(page.getByText('Wynwood Studio')).toBeVisible()
  })

  test('search filters in real time', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/apartments')
    await page.getByRole('searchbox').fill('downtown')
    await expect(page.getByText('Downtown Loft')).toBeVisible()
    await expect(page.getByText('Ocean View Suite')).not.toBeVisible()
  })

  test('create new apartment and it appears in the table', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/apartments')
    await page.getByRole('button', { name: 'New Apartment' }).click()
    await expect(page.getByRole('heading', { name: 'New Apartment' })).toBeVisible()

    await page.getByLabel('Code').fill('APT-E2E')
    await page.getByLabel('Name').fill('E2E Test Apt')
    await page.getByLabel('Address').fill('Test St, 1')
    await page.getByLabel('Base Cleaning Value (USD)').fill('99')
    await page.getByRole('button', { name: 'Save' }).click()

    await expect(page.getByRole('heading', { name: 'New Apartment' })).not.toBeVisible()
    await expect(page.getByText('E2E Test Apt')).toBeVisible()
  })

  test('edit apartment updates name in the table', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/apartments')

    const row = page.locator('tr', { hasText: 'Ocean View Suite' })
    await row.getByRole('button', { name: 'Edit' }).click()
    await expect(page.getByRole('heading', { name: 'Edit Apartment' })).toBeVisible()

    const nameField = page.getByLabel('Name')
    await nameField.clear()
    await nameField.fill('Ocean Updated')
    await page.getByRole('button', { name: 'Save' }).click()

    await expect(page.getByRole('heading', { name: 'Edit Apartment' })).not.toBeVisible()
    await expect(page.getByText('Ocean Updated')).toBeVisible()
  })

  test('toggle active/inactive changes badge', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/apartments')

    const row = page.locator('tr', { hasText: 'Wynwood Studio' })
    await expect(row.getByText('Active')).toBeVisible()

    await row.getByRole('button', { name: 'Deactivate' }).click()
    await expect(row.getByText('Inactive')).toBeVisible()
  })
})
