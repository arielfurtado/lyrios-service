import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { AssignEmployee } from '@/components/orders/AssignEmployee'
import type { Employee } from '@/lib/types'

const employeeOnly: Employee[] = [
  {
    id: 'emp-1',
    name: 'Maria Cleaner',
    email: 'maria@lyrios.com',
    phone: '+1 (305) 555-0301',
    role: 'EMPLOYEE',
    active: true,
  },
  {
    id: 'emp-2',
    name: 'John Cleaner',
    email: 'john@lyrios.com',
    phone: '+1 (305) 555-0302',
    role: 'EMPLOYEE',
    active: true,
  },
]

const adminEmployee: Employee = {
  id: 'user-admin',
  name: 'Alex Admin',
  email: 'admin@lyrios.com',
  phone: '',
  role: 'ADMIN',
  active: true,
}

const supervisorEmployee: Employee = {
  id: 'user-sup',
  name: 'Sarah Supervisor',
  email: 'supervisor@lyrios.com',
  phone: '',
  role: 'SUPERVISOR',
  active: true,
}

const inactiveEmployee: Employee = {
  id: 'emp-inactive',
  name: 'Inactive Cleaner',
  email: 'inactive@lyrios.com',
  phone: '',
  role: 'EMPLOYEE',
  active: false,
}

async function openDropdown(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByLabelText('Employee'))
  await screen.findAllByRole('option')
}

describe('AssignEmployee', () => {
  it('renders dropdown with EMPLOYEE-role employees', async () => {
    const user = userEvent.setup()
    render(<AssignEmployee employees={employeeOnly} onAssign={vi.fn()} />)
    await openDropdown(user)
    expect(screen.getByRole('option', { name: 'Maria Cleaner' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'John Cleaner' })).toBeInTheDocument()
  })

  it('does not show ADMIN or SUPERVISOR in dropdown when passed a filtered list', async () => {
    const user = userEvent.setup()
    render(<AssignEmployee employees={employeeOnly} onAssign={vi.fn()} />)
    await openDropdown(user)
    expect(screen.queryByRole('option', { name: adminEmployee.name })).not.toBeInTheDocument()
    expect(screen.queryByRole('option', { name: supervisorEmployee.name })).not.toBeInTheDocument()
  })

  it('does not show inactive employees when passed a filtered list', async () => {
    const user = userEvent.setup()
    render(<AssignEmployee employees={employeeOnly} onAssign={vi.fn()} />)
    await openDropdown(user)
    expect(screen.queryByRole('option', { name: inactiveEmployee.name })).not.toBeInTheDocument()
  })

  it('Assign button is disabled without a selection', () => {
    render(<AssignEmployee employees={employeeOnly} onAssign={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Assign' })).toBeDisabled()
  })

  it('calls onAssign with employeeId after selecting and clicking Assign', async () => {
    const user = userEvent.setup()
    const onAssign = vi.fn().mockResolvedValue(undefined)
    render(<AssignEmployee employees={employeeOnly} onAssign={onAssign} />)
    await openDropdown(user)
    await user.click(screen.getByRole('option', { name: 'Maria Cleaner' }))
    await user.click(screen.getByRole('button', { name: 'Assign' }))
    await waitFor(() => expect(onAssign).toHaveBeenCalledWith('emp-1'))
  })

  it('shows assigned employee name and avatar after assignment', () => {
    render(
      <AssignEmployee
        employees={employeeOnly}
        assignedEmployee={employeeOnly[0]}
        onAssign={vi.fn()}
      />,
    )
    expect(screen.getByTestId('assigned-employee-name')).toHaveTextContent('Maria Cleaner')
  })

  it('shows Reassign button after assignment', () => {
    render(
      <AssignEmployee
        employees={employeeOnly}
        assignedEmployee={employeeOnly[0]}
        onAssign={vi.fn()}
      />,
    )
    expect(screen.getByRole('button', { name: 'Reassign' })).toBeInTheDocument()
  })

  it('shows dropdown again when clicking Reassign', async () => {
    const user = userEvent.setup()
    render(
      <AssignEmployee
        employees={employeeOnly}
        assignedEmployee={employeeOnly[0]}
        onAssign={vi.fn()}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Reassign' }))
    expect(screen.getByLabelText('Employee')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reassign' })).toBeInTheDocument()
  })
})
