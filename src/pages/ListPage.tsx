import type { Info as InfoType } from '../rickandmorty/interfaces.ts';
import type { Character as CharacterType } from '../rickandmorty/interfaces.ts';
import CharacterCard from '../components/CharacterCard.tsx';
import { useFetch } from '../hooks/useFetch.ts';
import PaginationBar from '../components/PaginationBar.tsx';
import type { PaginationInfo } from '../interfaces.ts';
import { getPageFromUrl } from '../rickandmorty/rickandmorty.ts';
import { useSearchParams } from 'react-router';

export default function ListPage() {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const url = `https://rickandmortyapi.com/api/character/?page=${page}`;
  const { data, isLoading, error, status } = useFetch<InfoType<CharacterType[]>>(url);
  console.log(data?.info);
  const info: PaginationInfo | undefined = data?.info
    ? {
        count: data?.info?.count,
        pages: data?.info?.pages,
        current_page: page,
        next_page: getPageFromUrl(data?.info?.next),
        prev_page: getPageFromUrl(data?.info?.prev),
      }
    : undefined;

  return (
    <div className="list">
      <h1>List page</h1>
      {isLoading && <p>Loading character...</p>}
      {!isLoading && error && status !== 404 && (
        <p role="alert">Failed to load list of characters: {error}</p>
      )}
      {!isLoading && data && (
        <>
          <PaginationBar info={info} />
          <div className="character-list">
            {data.results?.map((character: CharacterType) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
