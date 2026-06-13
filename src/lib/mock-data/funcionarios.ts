import type { Employee } from '../types'

export const mockEmployees: Employee[] = [
  {
    id: 'user-admin',
    name: 'Alex Admin',
    email: 'admin@lyrios.com',
    phone: '+1 (305) 555-0100',
    role: 'ADMIN',
    document: 'DL-FL-12345',
    bankAccount: {
      bankName: 'Chase Bank',
      routingNumber: '021000021',
      accountNumber: '1234567890',
      accountType: 'checking',
    },
    active: true,
  },
  {
    id: 'user-supervisor',
    name: 'Sarah Supervisor',
    email: 'supervisor@lyrios.com',
    phone: '+1 (305) 555-0200',
    role: 'SUPERVISOR',
    document: 'DL-FL-67890',
    bankAccount: {
      bankName: 'Bank of America',
      routingNumber: '026009593',
      accountNumber: '9876543210',
      accountType: 'checking',
    },
    active: true,
  },
  {
    id: 'user-emp-1',
    name: 'Maria Cleaner',
    email: 'maria@lyrios.com',
    phone: '+1 (305) 555-0301',
    role: 'EMPLOYEE',
    document: 'DL-FL-11111',
    bankAccount: {
      bankName: 'Wells Fargo',
      routingNumber: '121000248',
      accountNumber: '1111222233',
      accountType: 'checking',
    },
    active: true,
  },
  {
    id: 'user-emp-2',
    name: 'John Cleaner',
    email: 'john@lyrios.com',
    phone: '+1 (305) 555-0302',
    role: 'EMPLOYEE',
    document: 'DL-FL-22222',
    bankAccount: {
      bankName: 'Citibank',
      routingNumber: '021000089',
      accountNumber: '4444555566',
      accountType: 'savings',
    },
    active: true,
  },
]
