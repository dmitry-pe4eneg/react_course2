export const MOCK_SEARCH = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [
    {
      id: 62,
      name: 'Canklanker Thom',
      status: 'Dead',
      species: 'Alien',
      type: 'Gromflomite',
      gender: 'Male',
      origin: {
        name: 'Gromflom Prime',
        url: 'https://rickandmortyapi.com/api/location/19',
      },
      location: {
        name: 'unknown',
        url: '',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/62.jpeg',
      episode: ['https://rickandmortyapi.com/api/episode/1'],
      url: 'https://rickandmortyapi.com/api/character/62',
      created: '2017-11-05T12:06:23.217Z',
    },
  ],
};

export const MOCK_CHARACTER_62 = {
  id: 62,
  name: 'Canklanker Thom',
  status: 'Dead',
  species: 'Alien',
  type: 'Gromflomite',
  gender: 'Male',
  origin: {
    name: 'Gromflom Prime',
    url: 'https://rickandmortyapi.com/api/location/19',
  },
  location: {
    name: 'unknown',
    url: '',
  },
  image: 'https://rickandmortyapi.com/api/character/avatar/62.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/62',
  created: '2017-11-05T12:06:23.217Z',
};

export const MOCK_PAGE1 = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character/?page=2',
    prev: null,
  },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Male',
      origin: {
        name: 'Earth (C-137)',
        url: 'https://rickandmortyapi.com/api/location/1',
      },
      location: {
        name: 'Citadel of Ricks',
        url: 'https://rickandmortyapi.com/api/location/3',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
      episode: [
        'https://rickandmortyapi.com/api/episode/1',
        'https://rickandmortyapi.com/api/episode/2',
        'https://rickandmortyapi.com/api/episode/3',
        'https://rickandmortyapi.com/api/episode/4',
        'https://rickandmortyapi.com/api/episode/5',
      ],
      url: 'https://rickandmortyapi.com/api/character/1',
      created: '2017-11-04T18:48:46.250Z',
    },
    {
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Male',
      origin: {
        name: 'unknown',
        url: '',
      },
      location: {
        name: 'Citadel of Ricks',
        url: 'https://rickandmortyapi.com/api/location/3',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
      episode: [
        'https://rickandmortyapi.com/api/episode/1',
        'https://rickandmortyapi.com/api/episode/2',
        'https://rickandmortyapi.com/api/episode/3',
      ],
      url: 'https://rickandmortyapi.com/api/character/2',
      created: '2017-11-04T18:50:21.651Z',
    },
    {
      id: 3,
      name: 'Summer Smith',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Female',
      origin: {
        name: 'Earth (Replacement Dimension)',
        url: 'https://rickandmortyapi.com/api/location/20',
      },
      location: {
        name: 'Earth (Replacement Dimension)',
        url: 'https://rickandmortyapi.com/api/location/20',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
      episode: [
        'https://rickandmortyapi.com/api/episode/6',
        'https://rickandmortyapi.com/api/episode/7',
        'https://rickandmortyapi.com/api/episode/8',
        'https://rickandmortyapi.com/api/episode/9',
        'https://rickandmortyapi.com/api/episode/10',
      ],
      url: 'https://rickandmortyapi.com/api/character/3',
      created: '2017-11-04T19:09:56.428Z',
    },
    {
      id: 4,
      name: 'Beth Smith',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Female',
      origin: {
        name: 'Earth (Replacement Dimension)',
        url: 'https://rickandmortyapi.com/api/location/20',
      },
      location: {
        name: 'Earth (Replacement Dimension)',
        url: 'https://rickandmortyapi.com/api/location/20',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
      episode: [
        'https://rickandmortyapi.com/api/episode/6',
        'https://rickandmortyapi.com/api/episode/7',
        'https://rickandmortyapi.com/api/episode/8',
      ],
      url: 'https://rickandmortyapi.com/api/character/4',
      created: '2017-11-04T19:22:43.665Z',
    },
  ],
};

export const MOCK_PAGE2_SHORT = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character/?page=3',
    prev: 'https://rickandmortyapi.com/api/character/?page=1',
  },
  results: [
    {
      id: 21,
      name: 'Aqua Morty',
      status: 'unknown',
      species: 'Humanoid',
      type: 'Fish-Person',
      gender: 'Male',
      origin: {
        name: 'unknown',
        url: '',
      },
      location: {
        name: 'Citadel of Ricks',
        url: 'https://rickandmortyapi.com/api/location/3',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/21.jpeg',
      episode: [
        'https://rickandmortyapi.com/api/episode/10',
        'https://rickandmortyapi.com/api/episode/22',
      ],
      url: 'https://rickandmortyapi.com/api/character/21',
      created: '2017-11-04T22:39:48.055Z',
    },
  ],
};

export const MOCK_PAGE3_SHORT = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character/?page=4',
    prev: 'https://rickandmortyapi.com/api/character/?page=2',
  },
  results: [
    {
      id: 41,
      name: 'Big Boobed Waitress',
      status: 'Alive',
      species: 'Mythological Creature',
      type: '',
      gender: 'Female',
      origin: {
        name: 'Fantasy World',
        url: 'https://rickandmortyapi.com/api/location/48',
      },
      location: {
        name: 'Fantasy World',
        url: 'https://rickandmortyapi.com/api/location/48',
      },
      image: 'https://rickandmortyapi.com/api/character/avatar/41.jpeg',
      episode: ['https://rickandmortyapi.com/api/episode/5'],
      url: 'https://rickandmortyapi.com/api/character/41',
      created: '2017-11-05T10:13:45.960Z',
    },
  ],
};
