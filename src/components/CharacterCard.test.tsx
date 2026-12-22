import { render, screen, within } from '@testing-library/react';
import type { Character as CharacterType } from '../rickandmorty/interfaces';
import CharacterCard from './CharacterCard';
import { MemoryRouter } from 'react-router';

function createCharacter(overrides: Partial<CharacterType> = {}): CharacterType {
  return {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: '' },
    location: { name: 'Citadel of Ricks', url: '' },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: [],
    url: '',
    created: '',
    ...overrides,
  } as CharacterType;
}

describe('CharacterCard', () => {
  it('renders character info and image', () => {
    const character = createCharacter({
      id: 42,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      type: 'Clone',
      gender: 'Male',
      location: { name: 'Earth (Replacement Dimension)', url: '' },
      image: 'https://example.com/morty.png',
    });

    render(
      <MemoryRouter>
        <CharacterCard character={character} />
      </MemoryRouter>,
    );

    const article = screen.getByRole('article');
    expect(article).toHaveClass('character-card');

    const img = screen.getByRole('img', { name: 'Morty Smith' });
    expect(img).toHaveAttribute('src', 'https://example.com/morty.png');

    const link = screen.getByRole('link', { name: 'Morty Smith' });
    expect(link).toHaveAttribute('href', '/character/42');
    expect(link).toHaveClass('characterCardLink');
    expect(within(link).getByRole('heading', { level: 2 })).toHaveTextContent('Morty Smith');

    expect(screen.getByText('Alive - Human')).toBeInTheDocument();
    expect(screen.getByText('Type:').parentElement).toHaveTextContent('Type:Clone');
    expect(screen.getByText('Gender:').parentElement).toHaveTextContent('Gender:Male');
    expect(screen.getByText('Last known location:').parentElement).toHaveTextContent(
      'Last known location:Earth (Replacement Dimension)',
    );
  });

  it('renders heading without a link when isLink is false', () => {
    const character = createCharacter({ id: 7, name: 'Summer Smith' });

    render(<CharacterCard character={character} isLink={false} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Summer Smith');
  });

  it('handles empty optional type field cleanly', () => {
    const character = createCharacter({ type: '' });
    render(
      <MemoryRouter>
        <CharacterCard character={character} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Type:').parentElement).toHaveTextContent('Type:');
  });
});
