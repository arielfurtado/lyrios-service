import { test, expect } from '@playwright/test'

test.describe('Login Screen', () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies()
  })

  test('page loads with role select and disabled button', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByLabel('Role')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeDisabled()
  })

  test('button stays disabled without a selection', async ({ page }) => {
    await page.goto('/login')
    const button = page.getByRole('button', { name: 'Sign In' })
    await expect(button).toBeDisabled()
    await button.click({ force: true })
    await expect(page).toHaveURL('/login')
  })

  test('selecting Admin and clicking Sign In redirects to /admin/dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Role').click()
    await page.getByRole('option', { name: 'Admin' }).click()
    await page.getByRole('button', { name: 'Sign In' }).click()
    await expect(page).toHaveURL('/admin/dashboard')
  })

  test('selecting Supervisor and clicking Sign In redirects to /supervisor/dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Role').click()
    await page.getByRole('option', { name: 'Supervisor' }).click()
    await page.getByRole('button', { name: 'Sign In' }).click()
    await expect(page).toHaveURL('/supervisor/dashboard')
  })

  test('selecting Employee and clicking Sign In redirects to /employee/dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Role').click()
    await page.getByRole('option', { name: 'Employee' }).click()
    await page.getByRole('button', { name: 'Sign In' }).click()
    await expect(page).toHaveURL('/employee/dashboard')
  })

  test('accessing /admin/dashboard without auth redirects to /login', async ({ page }) => {
    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL('/login')
  })

  test('logout clears session and redirects to /login', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Role').click()
    await page.getByRole('option', { name: 'Admin' }).click()
    await page.getByRole('button', { name: 'Sign In' }).click()
    await expect(page).toHaveURL('/admin/dashboard')

    await page.getByRole('button', { name: 'Logout' }).click()
    await expect(page).toHaveURL('/login')

    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL('/login')
  })
})
