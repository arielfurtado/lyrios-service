import { test, expect } from '@playwright/test'

async function loginAsAdmin(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await expect(page.getByRole('option', { name: 'Admin' })).toBeVisible()
  await page.getByRole('option', { name: 'Admin' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/admin/dashboard')
}

async function loginAsSupervisor(page: import('@playwright/test').Page) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Role').click()
  await expect(page.getByRole('option', { name: 'Supervisor' })).toBeVisible()
  await page.getByRole('option', { name: 'Supervisor' }).click()
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL('/supervisor/dashboard')
}

function getFutureDate() {
  const d = new Date()
  d.setDate(d.getDate() + 2)
  return d.toISOString().slice(0, 10)
}

async function createOrderViaApi(page: import('@playwright/test').Page): Promise<string> {
  const scheduledAt = `${getFutureDate()}T10:00:00.000Z`
  const response = await page.request.post('/api/orders', {
    data: { apartmentId: 'apt-1', scheduledAt },
  })
  const order = await response.json()
  return order.id as string
}

async function gotoOrderPageAndWaitForData(
  page: import('@playwright/test').Page,
  path: string,
) {
  const employeesLoaded = page.waitForResponse(
    (r) => r.url().includes('/api/employees') && r.status() === 200,
  )
  await page.goto(path)
  await employeesLoaded
  await expect(page.getByText('Assign Employee')).toBeVisible({ timeout: 10000 })
}

test.describe('Assign Employee — Supervisor', () => {
  test.beforeAll(async ({ browser }) => {
    // Warm up the supervisor orders route so that module compilation
    // does not reset the in-memory store during the actual tests.
    const page = await browser.newPage()
    await loginAsSupervisor(page)
    await page.goto('/supervisor/orders/order-1')
    await page.waitForLoadState('networkidle')
    await page.close()
  })

  test('shows Assign Employee section on a CREATED order', async ({ page }) => {
    await loginAsSupervisor(page)
    const orderId = await createOrderViaApi(page)
    await gotoOrderPageAndWaitForData(page, `/supervisor/orders/${orderId}`)
    await expect(page.getByText('Assign Employee')).toBeVisible()
    await expect(page.getByLabel('Employee')).toBeVisible()
  })

  test('dropdown shows only active EMPLOYEE-role employees', async ({ page }) => {
    await loginAsSupervisor(page)
    const orderId = await createOrderViaApi(page)
    await gotoOrderPageAndWaitForData(page, `/supervisor/orders/${orderId}`)
    await page.getByLabel('Employee').click()
    const options = page.getByRole('option')
    await expect(options.first()).toBeVisible()
    const count = await options.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < count; i++) {
      const text = await options.nth(i).textContent()
      expect(text).not.toMatch(/Admin|Supervisor/i)
    }
  })

  test('assigns employee and order status changes to Allocated', async ({ page }) => {
    await loginAsSupervisor(page)
    const orderId = await createOrderViaApi(page)
    await gotoOrderPageAndWaitForData(page, `/supervisor/orders/${orderId}`)
    await page.getByLabel('Employee').click()
    await expect(page.getByRole('option').first()).toBeVisible()
    await page.getByRole('option').first().click()
    await page.getByRole('button', { name: 'Assign' }).click()

    await expect(page.getByText('Allocated')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Reassign' })).toBeVisible()
  })

  test('assigned employee name appears on the page after assigning', async ({ page }) => {
    await loginAsSupervisor(page)
    const orderId = await createOrderViaApi(page)
    await gotoOrderPageAndWaitForData(page, `/supervisor/orders/${orderId}`)
    await page.getByLabel('Employee').click()
    await expect(page.getByRole('option').first()).toBeVisible()
    const firstOption = page.getByRole('option').first()
    const employeeName = await firstOption.textContent()
    await firstOption.click()
    await page.getByRole('button', { name: 'Assign' }).click()

    await expect(page.getByTestId('assigned-employee-name')).toHaveText(employeeName ?? '', {
      timeout: 10000,
    })
  })

  test('reassign updates employee without creating new order', async ({ page }) => {
    await loginAsSupervisor(page)
    const orderId = await createOrderViaApi(page)
    await gotoOrderPageAndWaitForData(page, `/supervisor/orders/${orderId}`)

    await page.getByLabel('Employee').click()
    await expect(page.getByRole('option').first()).toBeVisible()
    await page.getByRole('option').first().click()
    await page.getByRole('button', { name: 'Assign' }).click()
    await expect(page.getByRole('button', { name: 'Reassign' })).toBeVisible()

    await page.getByRole('button', { name: 'Reassign' }).click()
    await page.getByLabel('Employee').click()
    await expect(page.getByRole('option').last()).toBeVisible()
    await page.getByRole('option').last().click()
    await page.getByRole('button', { name: 'Reassign' }).click()

    await expect(page).toHaveURL(new RegExp(`/supervisor/orders/${orderId}$`))
    await expect(page.getByText('Allocated')).toBeVisible()
  })
})

test.describe('Assign Employee — Admin', () => {
  test('Admin can also assign employee to a CREATED order', async ({ page }) => {
    await loginAsAdmin(page)
    const orderId = await createOrderViaApi(page)
    await gotoOrderPageAndWaitForData(page, `/admin/orders/${orderId}`)

    await page.getByLabel('Employee').click()
    await expect(page.getByRole('option').first()).toBeVisible()
    await page.getByRole('option').first().click()
    await page.getByRole('button', { name: 'Assign' }).click()

    await expect(page.getByText('Allocated')).toBeVisible()
    void orderId
  })
})
