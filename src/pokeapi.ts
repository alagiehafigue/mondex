import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache = new Cache(5 * 60 * 1000);

  constructor() {}

  async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
    console.log("url", url);
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached){
      console.log("cache hit");
      return cached;
    }
    const res = await fetch(url, {
      method: "GET", 
      headers: {
        "Content-Type": "application/json",
        
      },
      mode: "cors",
    })

    const data = await res.json();
    this.cache.add(url, data)

    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`
    const cached = this.cache.get<Location>(url);
    if (cached){
      console.log("cache hit");
      return cached
    }
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      mode: "cors"
    })
    const data = await res.json();
    this.cache.add(url, data)
    return data;
  }
  
  async getPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(url);

    if (cached){
      console.log("cache hit");
      return cached;
    }
    
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      mode: "cors"
    })

    if (!res.ok){
      throw new Error(`Pokemon not found: ${res.statusText}`)
    }

    const data = await res.json();
    this.cache.add(url, data)
    return data;
  }
}



export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: Array<{
    base_stat: number;
    stat: { name: string };
  }>;
  types: Array<{
    type: { name: string };
  }>;
};