import { test, expect } from '@playwright/test'

test.describe('Tela de Login', () => {
  test.beforeEach(async ({ page }) => {
    // limpar cookie de sessão antes de cada teste
    await page.context().clearCookies()
  })

  test('página carrega com dropdown e botão desabilitado', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByRole('combobox')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Entrar' })).toBeDisabled()
  })

  test('botão permanece desabilitado sem seleção', async ({ page }) => {
    await page.goto('/login')
    const button = page.getByRole('button', { name: 'Entrar' })
    await expect(button).toBeDisabled()
    // tenta clicar (não deve navegar)
    await button.click({ force: true })
    await expect(page).toHaveURL('/login')
  })

  test('selecionar Admin e clicar Entrar redireciona para /admin/dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByRole('combobox').selectOption('ADMIN')
    await page.getByRole('button', { name: 'Entrar' }).click()
    await expect(page).toHaveURL('/admin/dashboard')
  })

  test('selecionar Supervisor e clicar Entrar redireciona para /supervisor/dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByRole('combobox').selectOption('SUPERVISOR')
    await page.getByRole('button', { name: 'Entrar' }).click()
    await expect(page).toHaveURL('/supervisor/dashboard')
  })

  test('selecionar Funcionário e clicar Entrar redireciona para /funcionario/dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByRole('combobox').selectOption('FUNCIONARIO')
    await page.getByRole('button', { name: 'Entrar' }).click()
    await expect(page).toHaveURL('/funcionario/dashboard')
  })

  test('acessar /admin/dashboard sem autenticação redireciona para /login', async ({ page }) => {
    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL('/login')
  })

  test('logout limpa sessão e redireciona para /login', async ({ page }) => {
    // login como Admin
    await page.goto('/login')
    await page.getByRole('combobox').selectOption('ADMIN')
    await page.getByRole('button', { name: 'Entrar' }).click()
    await expect(page).toHaveURL('/admin/dashboard')

    // logout
    await page.getByRole('button', { name: 'Logout' }).click()
    await expect(page).toHaveURL('/login')

    // tentar acessar dashboard sem sessão
    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL('/login')
  })
})
