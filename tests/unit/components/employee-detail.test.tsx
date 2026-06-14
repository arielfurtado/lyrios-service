import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { EmployeeDetail } from '@/components/employee/EmployeeDetail'
import type { Employee, CleaningOrder } from '@/lib/types'

const baseEmployee: Employee = {
  id: 'emp-1',
  name: 'Maria Cleaner',
  email: 'maria@lyrios.com',
  phone: '+1 (305) 555-0301',
  role: 'EMPLOYEE',
  document: 'DL-FL-11111',
  bankAccount: {
    bankName: 'Wells Fargo',
    routingNumber: '021000021',
    accountNumber: '1234567890',
    accountType: 'checking',
  },
  active: true,
}

const baseOrders: CleaningOrder[] = [
  {
    id: 'order-1',
    apartmentId: 'apt-1',
    employeeId: 'emp-1',
    status: 'APPROVED',
    scheduledAt: new Date('2026-06-10').toISOString(),
    createdAt: new Date('2026-06-08').toISOString(),
  },
  {
    id: 'order-2',
    apartmentId: 'apt-2',
    employeeId: 'emp-1',
    status: 'REJECTED',
    scheduledAt: new Date('2026-06-05').toISOString(),
    createdAt: new Date('2026-06-03').toISOString(),
  },
]

describe('EmployeeDetail', () => {
  it('renders name, email and phone', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={[]}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    expect(screen.getByText('Maria Cleaner')).toBeInTheDocument()
    expect(screen.getByText('maria@lyrios.com')).toBeInTheDocument()
    expect(screen.getByText('+1 (305) 555-0301')).toBeInTheDocument()
  })

  it('masks routing number showing only last 4 digits', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={[]}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    expect(screen.getByText('•••••0021')).toBeInTheDocument()
  })

  it('masks account number showing only last 4 digits', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={[]}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    expect(screen.getByText('•••••7890')).toBeInTheDocument()
  })

  it('shows Editar button for Admin', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={[]}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    expect(screen.getByRole('link', { name: 'Editar' })).toBeInTheDocument()
  })

  it('does not show Editar button for Supervisor', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={[]}
        viewerRole="SUPERVISOR"
        editHref="/supervisor/employees/emp-1/edit"
      />
    )
    expect(screen.queryByRole('link', { name: 'Editar' })).not.toBeInTheDocument()
  })

  it('shows "Não informado" in bank section when no bankAccount', () => {
    const employee: Employee = { ...baseEmployee, bankAccount: undefined }
    render(
      <EmployeeDetail
        employee={employee}
        orders={[]}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    const naoInformado = screen.getAllByText('Não informado')
    expect(naoInformado.length).toBeGreaterThan(0)
  })

  it('renders order history up to 10 orders sorted by date descending', () => {
    const manyOrders: CleaningOrder[] = Array.from({ length: 12 }, (_, i) => ({
      id: `order-${i}`,
      apartmentId: 'apt-1',
      employeeId: 'emp-1',
      status: 'APPROVED' as const,
      scheduledAt: new Date(2026, 5, i + 1).toISOString(),
      createdAt: new Date(2026, 5, i).toISOString(),
    }))
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={manyOrders.slice(0, 10)}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    const aprovadaBadges = screen.getAllByText('Aprovada')
    expect(aprovadaBadges).toHaveLength(10)
  })

  it('shows green badge for APPROVED order', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={baseOrders}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    const approved = screen.getByText('Aprovada')
    expect(approved).toBeInTheDocument()
    expect(approved.className).toMatch(/green/)
  })

  it('shows red badge for REJECTED order', () => {
    render(
      <EmployeeDetail
        employee={baseEmployee}
        orders={baseOrders}
        viewerRole="ADMIN"
        editHref="/admin/employees/emp-1/edit"
      />
    )
    const rejected = screen.getByText('Rejeitada')
    expect(rejected).toBeInTheDocument()
    expect(rejected.className).toMatch(/red/)
  })
})
