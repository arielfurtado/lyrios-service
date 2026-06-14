import { chromium, request } from '@playwright/test'

export default async function globalSetup() {
  const browser = await chromium.launch({
    executablePath: '/home/arielfurtado/.cache/ms-playwright/chromium-1223/chrome-linux64/chrome',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })

  const page = await browser.newPage()

  // Pre-warm all lazy-compiled routes so Next.js module initialisation
  // doesn't race with the in-memory store during actual tests.
  const routes = [
    '/login',
    '/admin/dashboard',
    '/supervisor/dashboard',
    '/employee/dashboard',
    '/admin/apartments',
    '/admin/employees',
    '/admin/orders/new',
  ]

  for (const route of routes) {
    await page.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' })
  }

  await browser.close()

  // Reset store to clean seed state after warm-up.
  const context = await request.newContext({ baseURL: 'http://localhost:3000' })
  await context.post('/api/test/reset')
  await context.dispose()
}
