import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { LoginForm } from '@/app/login/LoginForm'

describe('LoginForm', () => {
  it('renderiza dropdown com 3 opções de perfil', () => {
    render(<LoginForm onSubmit={vi.fn()} />)
    expect(screen.getByRole('option', { name: 'Admin' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Supervisor' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Funcionário' })).toBeInTheDocument()
  })

  it('botão Entrar está desabilitado quando nenhum perfil selecionado', () => {
    render(<LoginForm onSubmit={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeDisabled()
  })

  it('botão Entrar fica habilitado após selecionar um perfil', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={vi.fn()} />)
    await user.selectOptions(screen.getByRole('combobox'), 'ADMIN')
    expect(screen.getByRole('button', { name: 'Entrar' })).not.toBeDisabled()
  })

  it('chama onSubmit com o perfil correto ao clicar Entrar', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    await user.selectOptions(screen.getByRole('combobox'), 'SUPERVISOR')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))
    expect(onSubmit).toHaveBeenCalledWith('SUPERVISOR')
  })

  it('não chama onSubmit quando pressionado sem seleção', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    const button = screen.getByRole('button', { name: 'Entrar' })
    expect(button).toBeDisabled()
    // botão desabilitado não aciona o evento de submit
    await user.click(button)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
