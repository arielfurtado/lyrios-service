import type { Apartment } from '../types'

export const mockApartments: Apartment[] = [
  {
    id: 'apt-1',
    code: 'APT-101',
    name: 'Ocean View Suite',
    address: '101 Collins Ave, Miami Beach, FL 33139',
    baseCleaningValue: 150,
    active: true,
  },
  {
    id: 'apt-2',
    code: 'APT-204',
    name: 'Downtown Loft',
    address: '204 Brickell Ave, Miami, FL 33131',
    baseCleaningValue: 120,
    active: true,
  },
  {
    id: 'apt-3',
    code: 'APT-312',
    name: 'Wynwood Studio',
    address: '312 NW 2nd Ave, Miami, FL 33127',
    baseCleaningValue: 90,
    active: true,
  },
  {
    id: 'apt-4',
    code: 'APT-OLD',
    name: 'Archived Unit',
    address: '999 Old Rd, Miami, FL 33100',
    baseCleaningValue: 80,
    active: false,
  },
]
