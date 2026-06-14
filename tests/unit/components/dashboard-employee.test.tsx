import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { DashboardEmployee } from '@/components/employee/DashboardEmployee'
import type { Employee, CleaningOrder } from '@/lib/types'

const employee: Employee = {
  id: 'emp-test',
  name: 'Maria Cleaner',
  email: 'maria@lyrios.com',
  phone: '+1 555-0001',
  role: 'EMPLOYEE',
  active: true,
}

const makeOrder = (id: string, status: CleaningOrder['status'], daysAgo = 1): CleaningOrder => ({
  id,
  apartmentId: 'apt-1',
  employeeId: 'emp-test',
  status,
  scheduledAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  createdAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
})

function mockFetch(orders: CleaningOrder[]) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      json: () => Promise.resolve(orders),
    }),
  )
}

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('DashboardEmployee', () => {
  it('renders employee name in header', async () => {
    mockFetch([])
    render(<DashboardEmployee employee={employee} />)
    expect(screen.getByTestId('employee-name')).toHaveTextContent('Maria Cleaner')
  })

  it('"My Cleanings" section shows only ALLOCATED orders', async () => {
    const orders = [
      makeOrder('o1', 'ALLOCATED'),
      makeOrder('o2', 'AWAITING_APPROVAL'),
      makeOrder('o3', 'APPROVED'),
    ]
    mockFetch(orders)
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => expect(screen.getAllByText('Open').length).toBeGreaterThan(0))

    const myCleaningsSection = screen.getByTestId('section-my-cleanings')
    expect(myCleaningsSection).toHaveTextContent('Order #')
    expect(myCleaningsSection.querySelectorAll('[data-testid="status-badge-ALLOCATED"]').length).toBe(1)
    expect(myCleaningsSection.querySelectorAll('[data-testid="status-badge-AWAITING_APPROVAL"]').length).toBe(0)
  })

  it('"In Review" section shows only AWAITING_APPROVAL orders', async () => {
    const orders = [
      makeOrder('o1', 'ALLOCATED'),
      makeOrder('o2', 'AWAITING_APPROVAL'),
    ]
    mockFetch(orders)
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getAllByText('Open'))

    const inReviewSection = screen.getByTestId('section-in-review')
    expect(inReviewSection.querySelectorAll('[data-testid="status-badge-AWAITING_APPROVAL"]').length).toBe(1)
    expect(inReviewSection.querySelectorAll('[data-testid="status-badge-ALLOCATED"]').length).toBe(0)
  })

  it('"History" section shows only APPROVED or REJECTED orders (max 10)', async () => {
    const orders = [
      makeOrder('o1', 'ALLOCATED'),
      makeOrder('o2', 'APPROVED', 2),
      makeOrder('o3', 'REJECTED', 3),
      ...Array.from({ length: 12 }, (_, i) => makeOrder(`hist-${i}`, 'APPROVED', i + 4)),
    ]
    mockFetch(orders)
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getAllByText('Open'))

    const historySection = screen.getByTestId('section-history')
    const approvedBadges = historySection.querySelectorAll('[data-testid="status-badge-APPROVED"]')
    const rejectedBadges = historySection.querySelectorAll('[data-testid="status-badge-REJECTED"]')
    expect(approvedBadges.length + rejectedBadges.length).toBeLessThanOrEqual(10)
    expect(historySection.querySelectorAll('[data-testid="status-badge-ALLOCATED"]').length).toBe(0)
  })

  it('shows empty message when "My Cleanings" has no orders', async () => {
    mockFetch([])
    render(<DashboardEmployee employee={employee} />)
    const myCleaningsSection = screen.getByTestId('section-my-cleanings')
    expect(myCleaningsSection).toHaveTextContent('No cleaning allocated at the moment.')
  })

  it('shows empty message when "In Review" has no orders', async () => {
    mockFetch([])
    render(<DashboardEmployee employee={employee} />)
    const inReviewSection = screen.getByTestId('section-in-review')
    expect(inReviewSection).toHaveTextContent('No orders awaiting approval.')
  })

  it('shows empty message when "History" has no orders', async () => {
    mockFetch([])
    render(<DashboardEmployee employee={employee} />)
    const historySection = screen.getByTestId('section-history')
    expect(historySection).toHaveTextContent('No completed cleanings yet.')
  })

  it('ALLOCATED badge has blue class', async () => {
    mockFetch([makeOrder('o1', 'ALLOCATED')])
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getByTestId('status-badge-ALLOCATED'))
    const badge = screen.getByTestId('status-badge-ALLOCATED')
    expect(badge.className).toContain('bg-blue-100')
    expect(badge.className).toContain('text-blue-800')
  })

  it('AWAITING_APPROVAL badge has yellow class', async () => {
    mockFetch([makeOrder('o1', 'AWAITING_APPROVAL')])
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getByTestId('status-badge-AWAITING_APPROVAL'))
    const badge = screen.getByTestId('status-badge-AWAITING_APPROVAL')
    expect(badge.className).toContain('bg-yellow-100')
    expect(badge.className).toContain('text-yellow-800')
  })

  it('APPROVED badge has green class', async () => {
    mockFetch([makeOrder('o1', 'APPROVED')])
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getByTestId('status-badge-APPROVED'))
    const badge = screen.getByTestId('status-badge-APPROVED')
    expect(badge.className).toContain('bg-green-100')
    expect(badge.className).toContain('text-green-800')
  })

  it('REJECTED badge has red class', async () => {
    mockFetch([makeOrder('o1', 'REJECTED')])
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getByTestId('status-badge-REJECTED'))
    const badge = screen.getByTestId('status-badge-REJECTED')
    expect(badge.className).toContain('bg-red-100')
    expect(badge.className).toContain('text-red-800')
  })

  it('"Open" link navigates to /employee/orders/[id]', async () => {
    mockFetch([makeOrder('order-abc123', 'ALLOCATED')])
    render(<DashboardEmployee employee={employee} />)
    await waitFor(() => screen.getByRole('link', { name: 'Open' }))
    const link = screen.getByRole('link', { name: 'Open' })
    expect(link).toHaveAttribute('href', '/employee/orders/order-abc123')
  })
})
