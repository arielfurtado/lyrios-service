export type Perfil = 'ADMIN' | 'SUPERVISOR' | 'FUNCIONARIO'

export type StatusOrdem =
  | 'CRIADA'
  | 'ALOCADA'
  | 'AGUARDANDO_APROVACAO'
  | 'APROVADA'
  | 'REJEITADA'

export interface ContaBancaria {
  bankName: string
  routingNumber: string
  accountNumber: string
  accountType: 'checking' | 'savings'
}

export interface Apartamento {
  id: string
  codigo: string
  nome: string
  endereco: string
  valorLimpezaBase: number
  ativo: boolean
}

export interface Funcionario {
  id: string
  nome: string
  email: string
  telefone: string
  perfil: Perfil
  avatarUrl?: string
  documento?: string
  contaBancaria?: ContaBancaria
  ativo: boolean
}

export interface FotoLimpeza {
  id: string
  ordemId: string
  dataCaptura: string
  base64?: string
}

export interface Aprovacao {
  id: string
  ordemId: string
  supervisorId: string
  decisao: 'APROVADA' | 'REJEITADA'
  comentario?: string
  criadaEm: string
}

export interface Pagamento {
  id: string
  ordemId: string
  funcionarioId: string
  valorBase: number
  valorExtra: number
  observacao?: string
  pagoEm: string
  pagoPorId: string
  cancelado: boolean
  motivoCancelamento?: string
}

export interface OrdemLimpeza {
  id: string
  apartamentoId: string
  funcionarioId?: string
  status: StatusOrdem
  dataAgendada: string
  observacoes?: string
  criadaEm: string
}
