import type { Apartamento } from '../types'

export const mockApartamentos: Apartamento[] = [
  {
    id: 'apt-1',
    codigo: 'APT-101',
    nome: 'Ocean View Suite',
    endereco: '101 Collins Ave, Miami Beach, FL 33139',
    valorLimpezaBase: 150,
    ativo: true,
  },
  {
    id: 'apt-2',
    codigo: 'APT-204',
    nome: 'Downtown Loft',
    endereco: '204 Brickell Ave, Miami, FL 33131',
    valorLimpezaBase: 120,
    ativo: true,
  },
  {
    id: 'apt-3',
    codigo: 'APT-312',
    nome: 'Wynwood Studio',
    endereco: '312 NW 2nd Ave, Miami, FL 33127',
    valorLimpezaBase: 90,
    ativo: true,
  },
  {
    id: 'apt-4',
    codigo: 'APT-OLD',
    nome: 'Archived Unit',
    endereco: '999 Old Rd, Miami, FL 33100',
    valorLimpezaBase: 80,
    ativo: false,
  },
]
