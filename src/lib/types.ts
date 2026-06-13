export type Role = 'ADMIN' | 'SUPERVISOR' | 'EMPLOYEE'

export type OrderStatus =
  | 'CREATED'
  | 'ALLOCATED'
  | 'AWAITING_APPROVAL'
  | 'APPROVED'
  | 'REJECTED'

export interface BankAccount {
  bankName: string
  routingNumber: string
  accountNumber: string
  accountType: 'checking' | 'savings'
}

export interface Apartment {
  id: string
  code: string
  name: string
  address: string
  baseCleaningValue: number
  active: boolean
}

export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  role: Role
  avatarUrl?: string
  document?: string
  bankAccount?: BankAccount
  active: boolean
}

export interface CleaningPhoto {
  id: string
  orderId: string
  capturedAt: string
  base64?: string
}

export interface Approval {
  id: string
  orderId: string
  supervisorId: string
  decision: 'APPROVED' | 'REJECTED'
  comment?: string
  createdAt: string
}

export interface Payment {
  id: string
  orderId: string
  employeeId: string
  baseValue: number
  extraValue: number
  notes?: string
  paidAt: string
  paidById: string
  cancelled: boolean
  cancellationReason?: string
}

export interface CleaningOrder {
  id: string
  apartmentId: string
  employeeId?: string
  status: OrderStatus
  scheduledAt: string
  notes?: string
  createdAt: string
}
