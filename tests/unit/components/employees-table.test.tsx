import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { EmployeesTable } from '@/app/admin/employees/EmployeesTable'
import type { Employee } from '@/lib/types'

const mockEmployees: Employee[] = [
  {
    id: 'emp-1',
    name: 'Maria Cleaner',
    email: 'maria@lyrios.com',
    phone: '+1 (305) 555-0301',
    role: 'EMPLOYEE',
    avatarUrl: 'data:image/png;base64,avatar1',
    active: true,
  },
  {
    id: 'emp-2',
    name: 'John Supervisor',
    email: 'john@lyrios.com',
    phone: '+1 (305) 555-0302',
    role: 'SUPERVISOR',
    active: true,
  },
  {
    id: 'emp-3',
    name: 'Sara Inactive',
    email: 'sara@lyrios.com',
    phone: '+1 (305) 555-0303',
    role: 'EMPLOYEE',
    active: false,
  },
]

describe('EmployeesTable', () => {
  it('renders the list of employees', () => {
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    expect(screen.getByText('Maria Cleaner')).toBeInTheDocument()
    expect(screen.getByText('John Supervisor')).toBeInTheDocument()
    expect(screen.getByText('Sara Inactive')).toBeInTheDocument()
  })

  it('filters by name (case insensitive)', async () => {
    const user = userEvent.setup()
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    await user.type(screen.getByRole('searchbox'), 'maria')
    expect(screen.getByText('Maria Cleaner')).toBeInTheDocument()
    expect(screen.queryByText('John Supervisor')).not.toBeInTheDocument()
    expect(screen.queryByText('Sara Inactive')).not.toBeInTheDocument()
  })

  it('filters by email', async () => {
    const user = userEvent.setup()
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    await user.type(screen.getByRole('searchbox'), 'john@')
    expect(screen.getByText('John Supervisor')).toBeInTheDocument()
    expect(screen.queryByText('Maria Cleaner')).not.toBeInTheDocument()
  })

  it('shows Inactive badge for inactive employees', () => {
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    expect(screen.getByText('Inactive')).toBeInTheDocument()
  })

  it('shows avatar image for employees with avatarUrl', () => {
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    const img = screen.getByRole('img', { name: 'Maria Cleaner' })
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'data:image/png;base64,avatar1')
  })

  it('shows initials for employees without avatarUrl', () => {
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    expect(screen.getByText('JS')).toBeInTheDocument()
    expect(screen.getByText('SI')).toBeInTheDocument()
  })

  it('calls onEdit with the employee when Edit is clicked', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={onEdit}
        onToggleActive={vi.fn()}
      />
    )
    const editButtons = screen.getAllByRole('button', { name: 'Edit' })
    await user.click(editButtons[0])
    expect(onEdit).toHaveBeenCalledWith(mockEmployees[0])
  })

  it('calls onToggleActive when Deactivate is clicked', async () => {
    const user = userEvent.setup()
    const onToggleActive = vi.fn()
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={onToggleActive}
      />
    )
    const deactivateButtons = screen.getAllByRole('button', { name: 'Deactivate' })
    await user.click(deactivateButtons[0])
    expect(onToggleActive).toHaveBeenCalledWith(mockEmployees[0])
  })

  it('shows "No employees found" when search has no matches', async () => {
    const user = userEvent.setup()
    render(
      <EmployeesTable
        employees={mockEmployees}
        onEdit={vi.fn()}
        onToggleActive={vi.fn()}
      />
    )
    await user.type(screen.getByRole('searchbox'), 'nonexistent')
    expect(screen.getByText('No employees found.')).toBeInTheDocument()
  })
})
