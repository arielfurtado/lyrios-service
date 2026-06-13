import type { OrdemLimpeza, FotoLimpeza, Aprovacao, Pagamento } from '../types'

export const mockOrdens: OrdemLimpeza[] = [
  {
    id: 'ordem-1',
    apartamentoId: 'apt-1',
    funcionarioId: undefined,
    status: 'CRIADA',
    dataAgendada: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    observacoes: 'Guest checks out at 11am',
    criadaEm: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ordem-2',
    apartamentoId: 'apt-2',
    funcionarioId: 'user-func-1',
    status: 'ALOCADA',
    dataAgendada: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    criadaEm: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ordem-3',
    apartamentoId: 'apt-3',
    funcionarioId: 'user-func-2',
    status: 'AGUARDANDO_APROVACAO',
    dataAgendada: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    criadaEm: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ordem-4',
    apartamentoId: 'apt-1',
    funcionarioId: 'user-func-1',
    status: 'APROVADA',
    dataAgendada: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    criadaEm: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ordem-5',
    apartamentoId: 'apt-2',
    funcionarioId: 'user-func-2',
    status: 'REJEITADA',
    dataAgendada: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    criadaEm: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockFotos: FotoLimpeza[] = [
  {
    id: 'foto-1',
    ordemId: 'ordem-3',
    dataCaptura: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'foto-2',
    ordemId: 'ordem-3',
    dataCaptura: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 60000).toISOString(),
  },
  {
    id: 'foto-3',
    ordemId: 'ordem-4',
    dataCaptura: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockAprovacoes: Aprovacao[] = [
  {
    id: 'aprov-1',
    ordemId: 'ordem-4',
    supervisorId: 'user-supervisor',
    decisao: 'APROVADA',
    criadaEm: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'aprov-2',
    ordemId: 'ordem-5',
    supervisorId: 'user-supervisor',
    decisao: 'REJEITADA',
    comentario: 'Bathroom was not properly cleaned. Please redo and send new photos.',
    criadaEm: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockPagamentos: Pagamento[] = [
  {
    id: 'pag-1',
    ordemId: 'ordem-4',
    funcionarioId: 'user-func-1',
    valorBase: 150,
    valorExtra: 0,
    pagoEm: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    pagoPorId: 'user-admin',
    cancelado: false,
  },
]
