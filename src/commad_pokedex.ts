import { State } from "./state.js";

export async function commandPokedex(state: State, ...args: string[]): Promise<void>{
    const  caughtPokemonNames = Object.keys(state.pokedex);

    if (caughtPokemonNames.length === 0){
      console.log("Your pokedex is empty, Go catch some pokemon!");
      return 
    }

    console.log("Your Pokedex:");
    for (const name of caughtPokemonNames){
      console.log(` - ${name}`);
    }
}