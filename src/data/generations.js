// National Dex ranges per generation (stable, so no API call is needed).
export const GENERATIONS = [
  { id: 1, region: "Kanto", start: 1, end: 151 },
  { id: 2, region: "Johto", start: 152, end: 251 },
  { id: 3, region: "Hoenn", start: 252, end: 386 },
  { id: 4, region: "Sinnoh", start: 387, end: 493 },
  { id: 5, region: "Unova", start: 494, end: 649 },
  { id: 6, region: "Kalos", start: 650, end: 721 },
  { id: 7, region: "Alola", start: 722, end: 809 },
  { id: 8, region: "Galar", start: 810, end: 905 },
  { id: 9, region: "Paldea", start: 906, end: 1025 },
];

export const TOTAL_POKEMON = GENERATIONS[GENERATIONS.length - 1].end;

export const getGeneration = (id) => GENERATIONS.find((g) => g.id === id);
