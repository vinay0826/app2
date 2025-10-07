export type CapModel = {
  id: string;
  name: string;
  views: {
    front: string;
    back: string;
    left: string;
    right: string;
  };
  thumbnail: string;
};

export const capModels: CapModel[] = [
  {
    id: 'baseball-cap',
    name: 'Baseball Cap',
    views: {
      front: 'cap_baseball_front',
      back: 'cap_baseball_back',
      left: 'cap_baseball_left',
      right: 'cap_baseball_right',
    },
    thumbnail: 'cap_baseball_front'
  },
  {
    id: 'snapback',
    name: 'Snapback',
    views: {
      front: 'cap_snapback_front',
      back: 'cap_snapback_back',
      left: 'cap_snapback_left',
      right: 'cap_snapback_right',
    },
    thumbnail: 'cap_snapback_front'
  },
  {
    id: 'beanie',
    name: 'Beanie',
    views: {
      front: 'cap_beanie_front',
      back: 'cap_beanie_back',
      left: 'cap_beanie_left',
      right: 'cap_beanie_right',
    },
    thumbnail: 'cap_beanie_front'
  },
];
