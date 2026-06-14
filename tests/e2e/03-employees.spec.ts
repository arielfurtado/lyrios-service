import { test, expect } from '@playwright/test'

async function loginAsAdmin(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await page.getByRole('option', { name: 'Admin' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/admin/dashboard')
}

test.describe('Employees — CRUD', () => {
  test('shows employees table with mock data', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/employees')
    await expect(page.getByText('Alex Admin')).toBeVisible()
    await expect(page.getByText('Maria Cleaner')).toBeVisible()
    await expect(page.getByText('John Cleaner')).toBeVisible()
  })

  test('create new employee and it appears in the table', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/employees')
    await page.getByRole('button', { name: 'New Employee' }).click()
    await expect(page.getByRole('heading', { name: 'New Employee' })).toBeVisible()

    await page.getByLabel('Name', { exact: true }).fill('E2E Employee')
    await page.getByLabel('Email').fill('e2e.employee@test.com')
    await page.getByLabel('Phone').fill('+1 (305) 555-9999')
    await page.getByLabel('Profile').click()
    await page.getByRole('option', { name: 'Employee' }).click()
    await page.getByLabel('Routing Number').fill('123456789')
    await page.getByLabel('Account Number').fill('9876543210')
    await page.getByRole('button', { name: 'Save' }).click()

    await expect(page.getByRole('heading', { name: 'New Employee' })).not.toBeVisible()
    await expect(page.getByText('E2E Employee')).toBeVisible()
  })

  test('new employee persists after logout and re-login', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/employees')
    await page.getByRole('button', { name: 'New Employee' }).click()

    await page.getByLabel('Name', { exact: true }).fill('Persistent Worker')
    await page.getByLabel('Email').fill('persistent@test.com')
    await page.getByLabel('Profile').click()
    await page.getByRole('option', { name: 'Employee' }).click()
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByText('Persistent Worker')).toBeVisible()

    await page.getByRole('button', { name: 'Logout' }).click()
    await expect(page).toHaveURL('/login')

    await loginAsAdmin(page)
    await page.goto('/admin/employees')
    await expect(page.getByText('Persistent Worker')).toBeVisible()
  })

  test('edit employee phone and it updates in the table', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/employees')

    await page.getByRole('button', { name: 'New Employee' }).click()
    await page.getByLabel('Name', { exact: true }).fill('Phone Edit Test')
    await page.getByLabel('Email').fill('phone.edit@test.com')
    await page.getByLabel('Profile').click()
    await page.getByRole('option', { name: 'Employee' }).click()
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByText('Phone Edit Test')).toBeVisible()

    const row = page.locator('tr', { hasText: 'Phone Edit Test' })
    await row.getByRole('button', { name: 'Edit' }).click()
    await expect(page.getByRole('heading', { name: 'Edit Employee' })).toBeVisible()

    const phoneField = page.getByLabel('Phone')
    await phoneField.clear()
    await phoneField.fill('+1 (305) 777-0000')
    await page.getByRole('button', { name: 'Save' }).click()

    await expect(page.getByRole('heading', { name: 'Edit Employee' })).not.toBeVisible()
    await expect(page.getByText('+1 (305) 777-0000')).toBeVisible()
  })

  test('deactivate employee changes badge to Inactive', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto('/admin/employees')

    // Use a unique name/email per run to avoid mock store state from previous runs
    const ts = Date.now()
    const empName = `Deactivate Test ${ts}`
    const empEmail = `deactivate.${ts}@test.com`

    await page.getByRole('button', { name: 'New Employee' }).click()
    await page.getByLabel('Name', { exact: true }).fill(empName)
    await page.getByLabel('Email').fill(empEmail)
    await page.getByLabel('Profile').click()
    await page.getByRole('option', { name: 'Employee' }).click()
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByText(empName)).toBeVisible()

    const row = page.locator('tr', { hasText: empName })
    await expect(row.getByText('Active', { exact: true })).toBeVisible()

    await row.getByRole('button', { name: 'Deactivate' }).click()
    await expect(row.getByText('Inactive')).toBeVisible()
    await expect(row.getByRole('button', { name: 'Activate' })).toBeVisible()
  })
})
