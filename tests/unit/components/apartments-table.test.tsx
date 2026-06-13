import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { ApartmentsTable } from '@/app/admin/apartments/ApartmentsTable'
import type { Apartment } from '@/lib/types'

const mockApartments: Apartment[] = [
  { id: 'apt-1', code: 'APT-101', name: 'Ocean View Suite', address: '101 Collins', baseCleaningValue: 150, active: true },
  { id: 'apt-2', code: 'APT-204', name: 'Downtown Loft', address: '204 Brickell', baseCleaningValue: 120, active: true },
  { id: 'apt-3', code: 'APT-OLD', name: 'Archived Unit', address: '999 Old Rd', baseCleaningValue: 80, active: false },
]

describe('ApartmentsTable', () => {
  it('renders the list of apartments', () => {
    render(<ApartmentsTable apartments={mockApartments} onEdit={vi.fn()} onToggleActive={vi.fn()} />)
    expect(screen.getByText('Ocean View Suite')).toBeInTheDocument()
    expect(screen.getByText('Downtown Loft')).toBeInTheDocument()
    expect(screen.getByText('Archived Unit')).toBeInTheDocument()
  })

  it('filters results in real time (case insensitive)', async () => {
    const user = userEvent.setup()
    render(<ApartmentsTable apartments={mockApartments} onEdit={vi.fn()} onToggleActive={vi.fn()} />)
    await user.type(screen.getByRole('searchbox'), 'downtown')
    expect(screen.getByText('Downtown Loft')).toBeInTheDocument()
    expect(screen.queryByText('Ocean View Suite')).not.toBeInTheDocument()
    expect(screen.queryByText('Archived Unit')).not.toBeInTheDocument()
  })

  it('shows all apartments when search is cleared', async () => {
    const user = userEvent.setup()
    render(<ApartmentsTable apartments={mockApartments} onEdit={vi.fn()} onToggleActive={vi.fn()} />)
    const input = screen.getByRole('searchbox')
    await user.type(input, '204')
    await user.clear(input)
    expect(screen.getByText('Ocean View Suite')).toBeInTheDocument()
    expect(screen.getByText('Downtown Loft')).toBeInTheDocument()
    expect(screen.getByText('Archived Unit')).toBeInTheDocument()
  })

  it('shows "Inactive" badge for inactive apartments', () => {
    render(<ApartmentsTable apartments={mockApartments} onEdit={vi.fn()} onToggleActive={vi.fn()} />)
    const badges = screen.getAllByText('Inactive')
    expect(badges).toHaveLength(1)
  })

  it('calls onEdit with the apartment when Edit is clicked', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    render(<ApartmentsTable apartments={mockApartments} onEdit={onEdit} onToggleActive={vi.fn()} />)
    const editButtons = screen.getAllByRole('button', { name: 'Edit' })
    await user.click(editButtons[0])
    expect(onEdit).toHaveBeenCalledWith(mockApartments[0])
  })
})
