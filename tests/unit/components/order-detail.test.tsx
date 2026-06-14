import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { OrderDetail } from '@/components/orders/OrderDetail'
import type { CleaningOrder, Apartment, Employee } from '@/lib/types'

const order: CleaningOrder = {
  id: 'order-1',
  apartmentId: 'apt-1',
  employeeId: undefined,
  status: 'CREATED',
  scheduledAt: new Date('2030-07-01T10:00:00.000Z').toISOString(),
  createdAt: new Date('2030-06-30T08:00:00.000Z').toISOString(),
}

const apartment: Apartment = {
  id: 'apt-1',
  code: 'A101',
  name: 'Ocean View',
  address: '101 Beach Rd',
  baseCleaningValue: 150,
  active: true,
}

const employee: Employee = {
  id: 'emp-1',
  name: 'Maria Cleaner',
  email: 'maria@lyrios.com',
  phone: '+1 555 0000',
  role: 'EMPLOYEE',
  active: true,
}

describe('OrderDetail', () => {
  it('renders order status badge', () => {
    render(<OrderDetail order={order} />)
    expect(screen.getByText('Created')).toBeInTheDocument()
  })

  it('shows apartment name when provided', () => {
    render(<OrderDetail order={order} apartment={apartment} />)
    expect(screen.getByText('Ocean View (A101)')).toBeInTheDocument()
  })

  it('falls back to apartmentId when apartment is not provided', () => {
    render(<OrderDetail order={order} />)
    expect(screen.getByText('apt-1')).toBeInTheDocument()
  })

  it('shows "Not assigned" when no employee', () => {
    render(<OrderDetail order={order} />)
    expect(screen.getByText('Not assigned')).toBeInTheDocument()
  })

  it('shows employee name when provided', () => {
    render(<OrderDetail order={{ ...order, employeeId: 'emp-1' }} employee={employee} />)
    expect(screen.getByText('Maria Cleaner')).toBeInTheDocument()
  })

  it('shows notes when present', () => {
    const orderWithNotes = { ...order, notes: 'Guest checks out at 11am' }
    render(<OrderDetail order={orderWithNotes} />)
    expect(screen.getByText('Guest checks out at 11am')).toBeInTheDocument()
  })

  it('does not render notes section when notes is absent', () => {
    render(<OrderDetail order={order} />)
    expect(screen.queryByText('Notes')).not.toBeInTheDocument()
  })

  it('renders APPROVED status badge', () => {
    render(<OrderDetail order={{ ...order, status: 'APPROVED' }} />)
    expect(screen.getByText('Approved')).toBeInTheDocument()
  })

  it('renders REJECTED status badge', () => {
    render(<OrderDetail order={{ ...order, status: 'REJECTED' }} />)
    expect(screen.getByText('Rejected')).toBeInTheDocument()
  })
})
