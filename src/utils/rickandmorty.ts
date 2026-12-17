// const character: Character =
//     {
//         id: 1,
//         name: 'Rick Sanchez',
//         status: 'Alive',
//         species: 'Human',
//         type: '',
//         gender: 'Male',
//         origin: {
//             name: 'Earth (C-137)',
//             url: 'https://rickandmortyapi.com',
//         },
//         location: {
//             name: 'Citadel of Ricks',
//             url: 'https://rickandmortyapi.com',
//         },
//         image: 'https://rickandmortyapi.com',
//         episode: [
//             'https://rickandmortyapi.com',
//             'https://rickandmortyapi.com',
//         ],
//         url: 'https://rickandmortyapi.com',
//         created: '2017-11-04T18:48:46.250Z',
//     };
import type { Character as CharacterType } from './interfaces.ts';

export async function getCharacter(id: number): Promise<CharacterType> {
  // const controller = new AbortController();
  const Url = `https://rickandmortyapi.com/api/character/${id}`;
  const response: Response = await fetch(Url);
  //
  // ==if (!response.ok) throw new Error(`Failed to retrieve character ${id}. Server error.`);
  // const character = await response.json() as CharacterType;
  // controller.abort();
  return (await response.json()) as CharacterType;
}
