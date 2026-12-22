import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { GENDER_OPTIONS, STATUS_OPTIONS } from '../rickandmorty/rickandmorty';
import { SearchBar } from './SearchBar';

function LocationSearchDisplay() {
  const { search } = useLocation();
  return <output data-testid="search-params">{search}</output>;
}

function renderSearchBar(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <SearchBar />
      <LocationSearchDisplay />
    </MemoryRouter>,
  );
}

describe('SearchBar', () => {
  it('renders all filter fields, options, and action buttons', () => {
    renderSearchBar();

    const form = screen.getByRole('form', { name: 'Filter characters' });
    expect(form).toBeInTheDocument();

    const nameInput = screen.getByLabelText('Name');
    const typeInput = screen.getByLabelText('Type');
    const speciesInput = screen.getByLabelText('Species');
    const statusSelect = screen.getByLabelText('Status');
    const genderSelect = screen.getByLabelText('Gender');

    expect(nameInput).toHaveAttribute('type', 'search');
    expect(nameInput).toHaveAttribute('placeholder', 'Rick, Morty...');
    expect(typeInput).toHaveAttribute('type', 'text');
    expect(typeInput).toHaveAttribute('placeholder', 'Parasite, Cromulon...');
    expect(speciesInput).toHaveAttribute('type', 'text');
    expect(speciesInput).toHaveAttribute('placeholder', 'Human, Alien...');

    expect(statusSelect).toHaveValue('');
    expect(genderSelect).toHaveValue('');

    expect(within(statusSelect).getByRole('option', { name: 'Any' })).toHaveValue('');
    for (const option of STATUS_OPTIONS) {
      expect(within(statusSelect).getByRole('option', { name: option })).toHaveValue(option);
    }

    expect(within(genderSelect).getByRole('option', { name: 'Any' })).toHaveValue('');
    for (const option of GENDER_OPTIONS) {
      expect(within(genderSelect).getByRole('option', { name: option })).toHaveValue(option);
    }

    expect(screen.getByRole('button', { name: 'Apply filters' })).toHaveAttribute('type', 'submit');
    expect(screen.getByRole('button', { name: 'Reset' })).toHaveAttribute('type', 'reset');
  });

  it('initializes fields from URL search params', () => {
    renderSearchBar(
      '/?name=Abradolf%20Lincler&type=Human&species=Alien&status=Dead&gender=Genderless',
    );

    expect(screen.getByLabelText('Name')).toHaveValue('Abradolf Lincler');
    expect(screen.getByLabelText('Type')).toHaveValue('Human');
    expect(screen.getByLabelText('Species')).toHaveValue('Alien');
    expect(screen.getByLabelText('Status')).toHaveValue('Dead');
    expect(screen.getByLabelText('Gender')).toHaveValue('Genderless');
  });

  it('submits trimmed filters and updates URL params', async () => {
    const user = userEvent.setup();
    renderSearchBar();

    await user.type(screen.getByLabelText('Name'), ' Annie ');
    await user.type(screen.getByLabelText('Type'), ' ');
    await user.type(screen.getByLabelText('Species'), ' Human        ');
    await user.selectOptions(screen.getByLabelText('Status'), 'Alive');
    await user.selectOptions(screen.getByLabelText('Gender'), 'Female');

    await user.click(screen.getByRole('button', { name: 'Apply filters' }));

    const params = new URLSearchParams(screen.getByTestId('search-params').textContent ?? '');
    expect(params.get('name')).toBe('Annie');
    expect(params.get('type')).toBeNull();
    expect(params.get('species')).toBe('Human');
    expect(params.get('status')).toBe('Alive');
    expect(params.get('gender')).toBe('Female');
  });

  it('clears all params on reset and restores default', async () => {
    const user = userEvent.setup();

    renderSearchBar('/?name=Abadango&status=unknown&gender=Female');
    expect(screen.getByLabelText('Name')).toHaveValue('Abadango');
    expect(screen.getByLabelText('Status')).toHaveValue('unknown');
    expect(screen.getByLabelText('Gender')).toHaveValue('Female');

    await user.click(screen.getByRole('button', { name: 'Reset' }));

    expect(screen.getByTestId('search-params')).toHaveTextContent('');
    expect(screen.getByLabelText('Name')).toHaveValue('');
    expect(screen.getByLabelText('Type')).toHaveValue('');
    expect(screen.getByLabelText('Species')).toHaveValue('');
    expect(screen.getByLabelText('Status')).toHaveValue('');
    expect(screen.getByLabelText('Gender')).toHaveValue('');
  });
});
