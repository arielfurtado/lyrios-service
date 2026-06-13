import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { ApartmentForm } from '@/app/admin/apartments/ApartmentForm'
import type { Apartment } from '@/lib/types'

const existingApartment: Apartment = {
  id: 'apt-1',
  code: 'APT-101',
  name: 'Ocean View Suite',
  address: '101 Collins Ave',
  baseCleaningValue: 150,
  active: true,
}

describe('ApartmentForm', () => {
  it('renders all fields: code, name, address, base value, active toggle', () => {
    render(<ApartmentForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByLabelText('Code')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Base Cleaning Value (USD)')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Active' })).toBeInTheDocument()
  })

  it('shows validation error when code is missing', async () => {
    const user = userEvent.setup()
    render(<ApartmentForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Name'), 'Test')
    await user.type(screen.getByLabelText('Base Cleaning Value (USD)'), '100')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Code is required')).toBeInTheDocument()
  })

  it('shows validation error when name is missing', async () => {
    const user = userEvent.setup()
    render(<ApartmentForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Code'), 'APT-001')
    await user.type(screen.getByLabelText('Base Cleaning Value (USD)'), '100')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Name is required')).toBeInTheDocument()
  })

  it('shows validation error for negative base value', async () => {
    const user = userEvent.setup()
    render(<ApartmentForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Code'), 'APT-001')
    await user.type(screen.getByLabelText('Name'), 'Test')
    await user.type(screen.getByLabelText('Base Cleaning Value (USD)'), '-10')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Value must be greater than zero')).toBeInTheDocument()
  })

  it('shows validation error for zero base value', async () => {
    const user = userEvent.setup()
    render(<ApartmentForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Code'), 'APT-001')
    await user.type(screen.getByLabelText('Name'), 'Test')
    await user.type(screen.getByLabelText('Base Cleaning Value (USD)'), '0')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Value must be greater than zero')).toBeInTheDocument()
  })

  it('calls onSubmit with correct data on valid submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<ApartmentForm onSubmit={onSubmit} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Code'), 'APT-999')
    await user.type(screen.getByLabelText('Name'), 'New Apt')
    await user.type(screen.getByLabelText('Address'), '123 Main St')
    await user.type(screen.getByLabelText('Base Cleaning Value (USD)'), '200')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(onSubmit).toHaveBeenCalledWith({
      code: 'APT-999',
      name: 'New Apt',
      address: '123 Main St',
      baseCleaningValue: 200,
      active: true,
    })
  })

  it('pre-fills fields when editing an existing apartment', () => {
    render(<ApartmentForm apartment={existingApartment} onSubmit={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByLabelText('Code')).toHaveValue('APT-101')
    expect(screen.getByLabelText('Name')).toHaveValue('Ocean View Suite')
    expect(screen.getByLabelText('Address')).toHaveValue('101 Collins Ave')
    expect(screen.getByLabelText('Base Cleaning Value (USD)')).toHaveValue('150')
  })
})
