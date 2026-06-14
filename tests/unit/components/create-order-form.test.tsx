import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { CreateOrderForm } from '@/components/orders/CreateOrderForm'
import type { Apartment } from '@/lib/types'

const mockApartments: Apartment[] = [
  { id: 'apt-1', code: 'A101', name: 'Ocean View', address: '101 Beach Rd', baseCleaningValue: 150, active: true },
  { id: 'apt-2', code: 'A102', name: 'City Suite', address: '202 City St', baseCleaningValue: 120, active: true },
  { id: 'apt-3', code: 'A103', name: 'Inactive Unit', address: '303 Old Rd', baseCleaningValue: 100, active: false },
]

function getFutureDate() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

function getPastDate() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10)
}

describe('CreateOrderForm', () => {
  it('renders the apartment dropdown', () => {
    render(<CreateOrderForm apartments={mockApartments} onSubmit={vi.fn()} />)
    expect(screen.getByLabelText('Apartment')).toBeInTheDocument()
  })

  it('dropdown does not include inactive apartments', async () => {
    const user = userEvent.setup()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={vi.fn()} />)
    await user.click(screen.getByLabelText('Apartment'))
    expect(screen.getByRole('option', { name: /Ocean View/ })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /City Suite/ })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /Inactive Unit/ })).not.toBeInTheDocument()
  })

  it('shows error when submitting without selecting an apartment', async () => {
    const user = userEvent.setup()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={vi.fn()} />)
    await user.type(screen.getByLabelText('Date'), getFutureDate())
    await user.type(screen.getByLabelText('Time'), '10:00')
    await user.click(screen.getByRole('button', { name: 'Create Cleaning Order' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Select an apartment')
  })

  it('shows error "Date must be today or in the future" for a past date', async () => {
    const user = userEvent.setup()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={vi.fn()} />)
    await user.click(screen.getByLabelText('Apartment'))
    await user.click(await screen.findByRole('option', { name: /Ocean View/ }))
    await user.type(screen.getByLabelText('Date'), getPastDate())
    await user.type(screen.getByLabelText('Time'), '10:00')
    await user.click(screen.getByRole('button', { name: 'Create Cleaning Order' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Date must be today or in the future')
  })

  it("today's date with a future time is valid and does not show a date error", async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={onSubmit} />)
    await user.click(screen.getByLabelText('Apartment'))
    await user.click(await screen.findByRole('option', { name: /Ocean View/ }))
    await user.type(screen.getByLabelText('Date'), getTodayDate())
    await user.type(screen.getByLabelText('Time'), '23:59')
    await user.click(screen.getByRole('button', { name: 'Create Cleaning Order' }))
    expect(screen.queryByText('Date must be today or in the future')).not.toBeInTheDocument()
    expect(onSubmit).toHaveBeenCalled()
  })

  it('calls onSubmit with apartmentId, scheduledAt and notes on valid submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={onSubmit} />)
    await user.click(screen.getByLabelText('Apartment'))
    await user.click(await screen.findByRole('option', { name: /Ocean View/ }))
    await user.type(screen.getByLabelText('Date'), getFutureDate())
    await user.type(screen.getByLabelText('Time'), '10:00')
    await user.type(screen.getByLabelText('Notes (optional)'), 'Guest checks out at 11am')
    await user.click(screen.getByRole('button', { name: 'Create Cleaning Order' }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        apartmentId: 'apt-1',
        notes: 'Guest checks out at 11am',
      })
    )
    const call = onSubmit.mock.calls[0][0]
    expect(call.scheduledAt).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })

  it('notes field is optional — valid submit without notes', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={onSubmit} />)
    await user.click(screen.getByLabelText('Apartment'))
    await user.click(await screen.findByRole('option', { name: /Ocean View/ }))
    await user.type(screen.getByLabelText('Date'), getFutureDate())
    await user.type(screen.getByLabelText('Time'), '10:00')
    await user.click(screen.getByRole('button', { name: 'Create Cleaning Order' }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ apartmentId: 'apt-1' })
    )
    const call = onSubmit.mock.calls[0][0]
    expect(call.notes).toBeUndefined()
  })

  it('resets the form after a successful submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<CreateOrderForm apartments={mockApartments} onSubmit={onSubmit} />)
    await user.click(screen.getByLabelText('Apartment'))
    await user.click(await screen.findByRole('option', { name: /Ocean View/ }))
    await user.type(screen.getByLabelText('Date'), getFutureDate())
    await user.type(screen.getByLabelText('Time'), '10:00')
    await user.type(screen.getByLabelText('Notes (optional)'), 'Some note')
    await user.click(screen.getByRole('button', { name: 'Create Cleaning Order' }))

    expect(screen.getByLabelText('Date')).toHaveValue('')
    expect(screen.getByLabelText('Time')).toHaveValue('')
    expect(screen.getByLabelText('Notes (optional)')).toHaveValue('')
  })
})
