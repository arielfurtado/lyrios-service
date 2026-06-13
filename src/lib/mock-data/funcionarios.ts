import type { Funcionario } from '../types'

export const mockFuncionarios: Funcionario[] = [
  {
    id: 'user-admin',
    nome: 'Alex Admin',
    email: 'admin@lyrios.com',
    telefone: '+1 (305) 555-0100',
    perfil: 'ADMIN',
    documento: 'DL-FL-12345',
    contaBancaria: {
      bankName: 'Chase Bank',
      routingNumber: '021000021',
      accountNumber: '1234567890',
      accountType: 'checking',
    },
    ativo: true,
  },
  {
    id: 'user-supervisor',
    nome: 'Sarah Supervisor',
    email: 'supervisor@lyrios.com',
    telefone: '+1 (305) 555-0200',
    perfil: 'SUPERVISOR',
    documento: 'DL-FL-67890',
    contaBancaria: {
      bankName: 'Bank of America',
      routingNumber: '026009593',
      accountNumber: '9876543210',
      accountType: 'checking',
    },
    ativo: true,
  },
  {
    id: 'user-func-1',
    nome: 'Maria Cleaner',
    email: 'maria@lyrios.com',
    telefone: '+1 (305) 555-0301',
    perfil: 'FUNCIONARIO',
    documento: 'DL-FL-11111',
    contaBancaria: {
      bankName: 'Wells Fargo',
      routingNumber: '121000248',
      accountNumber: '1111222233',
      accountType: 'checking',
    },
    ativo: true,
  },
  {
    id: 'user-func-2',
    nome: 'John Cleaner',
    email: 'john@lyrios.com',
    telefone: '+1 (305) 555-0302',
    perfil: 'FUNCIONARIO',
    documento: 'DL-FL-22222',
    contaBancaria: {
      bankName: 'Citibank',
      routingNumber: '021000089',
      accountNumber: '4444555566',
      accountType: 'savings',
    },
    ativo: true,
  },
]
