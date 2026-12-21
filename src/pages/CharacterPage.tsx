import { useParams } from 'react-router';
import type { Character as CharacterType } from '../rickandmorty/interfaces.ts';
import CharacterCard from '../components/CharacterCard.tsx';
import { useFetch } from '../hooks/useFetch.ts';
import { Loader } from '../components/Loader.tsx';

export default function CharacterPage() {
  const { id } = useParams<{ id: string }>();
  const isValidId = id !== undefined && /^\d+$/u.test(id) && Number(id) > 0;
  const url = isValidId ? `https://rickandmortyapi.com/api/character/${id}` : null;
  const { data: character, isLoading, error, status } = useFetch<CharacterType>(url);
  return (
    <div className="character">
      <h1>Character page</h1>
      {isLoading && <Loader />}

      {!isValidId && <p role="alert">Wrong ID: {id}.</p>}
      {!isLoading && (!isValidId || status === 404) && (
        <p role="alert">No character exists with ID: {id}.</p>
      )}

      {!isLoading && isValidId && error && status !== 404 && (
        <p role="alert">Failed to load character: {error}</p>
      )}

      {character && !isLoading && <CharacterCard character={character} isLink={true} />}
    </div>
  );
}
