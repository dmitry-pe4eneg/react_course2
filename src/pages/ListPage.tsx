import type { Info as InfoType, Character as CharacterType } from '../rickandmorty/interfaces.ts';
import CharacterCard from '../components/CharacterCard.tsx';
import { useFetch } from '../hooks/useFetch.ts';
import PaginationBar from '../components/PaginationBar.tsx';
import { CHARACTER_URL, type PaginationInfo } from '../interfaces.ts';
import { SearchBar } from '../components/SearchBar.tsx';
import { buildQueryParams, buildQueryString } from '../rickandmorty/rickandmorty.ts';
import { useSearchParams } from 'react-router';

export default function ListPage() {
  const [searchParams] = useSearchParams();
  const queryParams = buildQueryParams(searchParams);
  const url = CHARACTER_URL + buildQueryString(queryParams);
  const { data, isLoading, error, status } = useFetch<InfoType<CharacterType[]>>(url);
  console.log(data?.info);
  console.log(`error: ${error} stat: ${status}`);
  const paginationInfo: PaginationInfo | undefined = data?.info
    ? {
        count: data?.info?.count,
        pages: data?.info?.pages,
        current_page: queryParams.page,
        next_page: data.info.next ? buildQueryString(queryParams, 1) : '',
        prev_page: data.info.prev ? buildQueryString(queryParams, -1) : '',
      }
    : undefined;
  console.log(paginationInfo);
  return (
    <div className="list">
      <h1>List page</h1>
      {isLoading && <p>Loading character...</p>}
      {!isLoading && error && status === 404 && (
        <p role="alert">No matching characters found: {error}</p>
      )}
      {!isLoading && error && status !== 404 && (
        <p role="alert">Failed to load list of characters: {error}</p>
      )}
      {!isLoading && data && (
        <>
          <PaginationBar info={paginationInfo} />
          <SearchBar />
          <div className="character-list">
            {data.results?.map((character: CharacterType) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
          <PaginationBar info={paginationInfo} />
        </>
      )}
    </div>
  );
}
