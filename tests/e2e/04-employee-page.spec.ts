import { test, expect } from '@playwright/test'

const ADMIN_EMPLOYEE_ID = 'user-emp-1'

async function loginAsAdmin(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await page.getByRole('option', { name: 'Admin' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/admin/dashboard')
}

async function loginAsSupervisor(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await page.getByRole('option', { name: 'Supervisor' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/supervisor/dashboard')
}

test.describe('Employee Page — Phase 04', () => {
  test('Admin sees employee details with masked bank data and Edit button', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto(`/admin/employees/${ADMIN_EMPLOYEE_ID}`)

    await expect(page.getByText('Maria Cleaner')).toBeVisible()
    await expect(page.getByText('maria@lyrios.com')).toBeVisible()
    await expect(page.getByText('+1 (305) 555-0301')).toBeVisible()

    await expect(page.getByText('•••••0248')).toBeVisible()
    await expect(page.getByText('•••••2233')).toBeVisible()

    await expect(page.getByRole('link', { name: 'Editar' })).toBeVisible()
  })

  test('Supervisor sees employee details but no Edit button', async ({ page }) => {
    await loginAsSupervisor(page)
    await page.goto(`/supervisor/employees/${ADMIN_EMPLOYEE_ID}`)

    await expect(page.getByText('Maria Cleaner')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Editar' })).not.toBeVisible()
  })

  test('employee with orders shows order history with correct status', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto(`/admin/employees/${ADMIN_EMPLOYEE_ID}`)

    await expect(page.getByText('Aprovada')).toBeVisible()
  })

  test('clicking Edit navigates to edit page', async ({ page }) => {
    await loginAsAdmin(page)
    await page.goto(`/admin/employees/${ADMIN_EMPLOYEE_ID}`)

    await page.getByRole('link', { name: 'Editar' }).click()
    await expect(page).toHaveURL(`/admin/employees/${ADMIN_EMPLOYEE_ID}/edit`)
  })
})
