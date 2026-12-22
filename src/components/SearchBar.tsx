import type { SubmitEvent, ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import type { CharacterStatus, CharacterGender, QueryValues } from '../interfaces.ts';
import { STATUS_OPTIONS, GENDER_OPTIONS, buildQueryParams } from '../rickandmorty/rickandmorty.ts';

type FilterFieldConfig =
  | {
      id: 'name' | 'type' | 'species';
      element: 'text';
      label: string;
      inputType: 'search' | 'text';
      placeholder: string;
    }
  | {
      id: 'status';
      element: 'select';
      label: string;
      options: readonly CharacterStatus[];
    }
  | {
      id: 'gender';
      element: 'select';
      label: string;
      options: readonly CharacterGender[];
    };

const FILTER_ELEMENTS: readonly FilterFieldConfig[] = [
  {
    id: 'name',
    element: 'text',
    label: 'Name',
    inputType: 'search',
    placeholder: 'Rick, Morty...',
  },
  {
    id: 'type',
    element: 'text',
    label: 'Type',
    inputType: 'text',
    placeholder: 'Parasite, Cromulon...',
  },
  {
    id: 'species',
    element: 'text',
    label: 'Species',
    inputType: 'text',
    placeholder: 'Human, Alien...',
  },
  {
    id: 'status',
    element: 'select',
    label: 'Status',
    options: STATUS_OPTIONS,
  },
  {
    id: 'gender',
    element: 'select',
    label: 'Gender',
    options: GENDER_OPTIONS,
  },
] as const;

const TEXT_KEYS = FILTER_ELEMENTS.map((field) => field.id);

function buildFilterParams(form: HTMLFormElement): URLSearchParams {
  const formData = new FormData(form);
  const next = new URLSearchParams();
  for (const key of TEXT_KEYS) {
    const raw = formData.get(key);
    const trimmed = typeof raw === 'string' ? raw.trim() : '';
    if (trimmed.length > 0) {
      next.set(key, trimmed);
    }
  }
  return next;
}

function renderFilterField(field: FilterFieldConfig, filters: QueryValues): ReactNode {
  switch (field.element) {
    case 'text':
      return (
        <label key={field.id}>
          {field.label}
          <input
            name={field.id}
            type={field.inputType}
            defaultValue={filters[field.id] ?? ''}
            placeholder={field.placeholder}
          />
        </label>
      );
    case 'select':
      return (
        <label key={field.id}>
          {field.label}
          <select name={field.id} defaultValue={filters[field.id] ?? ''}>
            <option value="">Any</option>
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      );
  }
}

export function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = buildQueryParams(searchParams);
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSearchParams(buildFilterParams(event.currentTarget));
  };
  const handleReset = (): void => {
    setSearchParams(new URLSearchParams());
  };
  return (
    <form
      key={searchParams.toString()}
      onSubmit={handleSubmit}
      onReset={handleReset}
      aria-label="Filter characters"
    >
      {FILTER_ELEMENTS.map((field) => renderFilterField(field, filters))}
      <button type="submit">Apply filters</button>
      <button type="reset">Reset</button>
    </form>
  );
}
