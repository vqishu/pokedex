const BASE_URL = 'https://pokeapi.co/api/v2';

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
}

export const getAllPokemonList = async (limit = 20, offset = 0): Promise<PokemonListResponse> => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) throw new Error('Failed to fetch Pokemon list');
  return response.json();
};

export const getPokemonDetails = async (idOrName: string | number) => {
  const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`);
  if (!response.ok) throw new Error(`Failed to fetch Pokemon details: ${response.status}`);
  return response.json();
};

export const getPokemonSpecies = async (idOrName: string | number) => {
  const response = await fetch(`${BASE_URL}/pokemon-species/${idOrName}`);
  if (!response.ok) throw new Error(`Failed to fetch Pokemon species: ${response.status}`);
  return response.json();
};

export const getEvolutionChain = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch Evolution chain');
  return response.json();
};

export const getAllTypes = async () => {
  const response = await fetch(`${BASE_URL}/type`);
  if (!response.ok) throw new Error('Failed to fetch Types');
  return response.json();
};
