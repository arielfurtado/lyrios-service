import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { LoginForm } from '@/app/login/LoginForm'

describe('LoginForm', () => {
  it('renders role select and sign in button', () => {
    render(<LoginForm onSubmit={vi.fn()} />)
    expect(screen.getByLabelText('Role')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
  })

  it('Sign In button is disabled when no role is selected', () => {
    render(<LoginForm onSubmit={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeDisabled()
  })

  it('Sign In button is enabled after selecting a role', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={vi.fn()} />)
    await user.click(screen.getByLabelText('Role'))
    await user.click(await screen.findByRole('option', { name: 'Admin' }))
    expect(screen.getByRole('button', { name: 'Sign In' })).not.toBeDisabled()
  })

  it('calls onSubmit with the correct role on click', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    await user.click(screen.getByLabelText('Role'))
    await user.click(await screen.findByRole('option', { name: 'Supervisor' }))
    await user.click(screen.getByRole('button', { name: 'Sign In' }))
    expect(onSubmit).toHaveBeenCalledWith('SUPERVISOR')
  })

  it('does not call onSubmit when button is disabled', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    const button = screen.getByRole('button', { name: 'Sign In' })
    expect(button).toBeDisabled()
    await user.click(button)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
