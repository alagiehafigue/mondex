import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>
}



export function initState(): State{
  const pokeapi = new PokeAPI();

     const readline = createInterface({
     input: process.stdin,
     output: process.stdout,
     prompt: "Pokedex > "
   
   })
   
   const commands = getCommands();

   return {
     readline,
     commands,
     pokeapi, 
     nextLocationsURL: null,
     prevLocationsURL: null,
     pokedex: {}
   }
  
}