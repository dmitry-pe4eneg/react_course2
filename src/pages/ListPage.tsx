import type { Info as InfoType } from '../utils/interfaces.ts';
import type { Character as CharacterType } from '../utils/interfaces.ts';
import CharacterCard from '../components/CharacterCard.tsx';
import { useFetch } from '../hooks/useFetch.ts';

export default function ListPage() {
  const url = `https://rickandmortyapi.com/api/character/`;
  const { data, isLoading, error, status } = useFetch<InfoType<CharacterType[]>>(url);

  return (
    <div className="list">
      <h1>List page</h1>
      {isLoading && <p>Loading character...</p>}
      {!isLoading && error && status !== 404 && (
        <p role="alert">Failed to load list of characters: {error}</p>
      )}
      {!isLoading && data && (
        <div className="character-list">
          {data.results?.map((character: CharacterType) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
}
