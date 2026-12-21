export const BASE = import.meta.env.BASE_URL.replace(/\/$/u, '');

export interface PaginationInfo {
  count: number;
  pages: number;
  queryParams: QueryValues;
  //current_page: number;
  // next_page: string;
  // prev_page: string;
}

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface QueryValues {
  page: number;
  name: string;
  type: string;
  species: string;
  status: CharacterStatus | '';
  gender: CharacterGender | '';
}

export const CHARACTER_URL = 'https://rickandmortyapi.com/api/character' as const;
