import type { CharacterGender, CharacterStatus, QueryValues } from '../interfaces.ts';

export const STATUS_OPTIONS: readonly CharacterStatus[] = ['Alive', 'Dead', 'unknown'];
export const GENDER_OPTIONS: readonly CharacterGender[] = [
  'Female',
  'Male',
  'Genderless',
  'unknown',
];

export function buildQueryParams(params: URLSearchParams): QueryValues {
  return {
    page: Number(params.get('page')) || 1,
    name: params.get('name') ?? '',
    type: params.get('type') ?? '',
    species: params.get('species') ?? '',
    status: parseStatus(params.get('status')),
    gender: parseGender(params.get('gender')),
  };
}
export function buildQueryString(params: QueryValues, modifierPrevNext: number = 0): string {
  const page: number = params.page + modifierPrevNext;
  if (page < 1) {
    return '';
  }
  const query = new URLSearchParams();

  const entries: Array<[string, string | undefined]> = [
    ['page', String(page)],
    ['name', params.name],
    ['type', params.type],
    ['species', params.species],
    ['status', params.status],
    ['gender', params.gender],
  ];

  for (const [key, value] of entries) {
    const trimmed = value?.trim();
    if (trimmed) {
      query.set(key, trimmed);
    }
  }

  return '/?' + query.toString();
}

function parseStatus(value: string | null): CharacterStatus | '' {
  return STATUS_OPTIONS.find((item) => item === value) ?? '';
}

function parseGender(value: string | null): CharacterGender | '' {
  return GENDER_OPTIONS.find((item) => item === value) ?? '';
}
