import type { CleaningOrder, CleaningPhoto, Approval, Payment } from '../types'

export const mockOrders: CleaningOrder[] = [
  {
    id: 'order-1',
    apartmentId: 'apt-1',
    employeeId: undefined,
    status: 'CREATED',
    scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Guest checks out at 11am',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-2',
    apartmentId: 'apt-2',
    employeeId: 'user-emp-1',
    status: 'ALLOCATED',
    scheduledAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-3',
    apartmentId: 'apt-3',
    employeeId: 'user-emp-2',
    status: 'AWAITING_APPROVAL',
    scheduledAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-4',
    apartmentId: 'apt-1',
    employeeId: 'user-emp-1',
    status: 'APPROVED',
    scheduledAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-5',
    apartmentId: 'apt-2',
    employeeId: 'user-emp-2',
    status: 'REJECTED',
    scheduledAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockPhotos: CleaningPhoto[] = [
  {
    id: 'photo-1',
    orderId: 'order-3',
    capturedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'photo-2',
    orderId: 'order-3',
    capturedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 60000).toISOString(),
  },
  {
    id: 'photo-3',
    orderId: 'order-4',
    capturedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockApprovals: Approval[] = [
  {
    id: 'approval-1',
    orderId: 'order-4',
    supervisorId: 'user-supervisor',
    decision: 'APPROVED',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'approval-2',
    orderId: 'order-5',
    supervisorId: 'user-supervisor',
    decision: 'REJECTED',
    comment: 'Bathroom was not properly cleaned. Please redo and send new photos.',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockPayments: Payment[] = [
  {
    id: 'payment-1',
    orderId: 'order-4',
    employeeId: 'user-emp-1',
    baseValue: 150,
    extraValue: 0,
    paidAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    paidById: 'user-admin',
    cancelled: false,
  },
]
