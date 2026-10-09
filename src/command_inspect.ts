import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]){
    if (args.length === 0){
      console.log("Error: Please provide a pokemon name to inspect.");
      return 
    }

    const pokemonName = args[0];
    const pokemon = state.pokedex[pokemonName];

      if (!pokemon){
        console.log("You have not caught any pokemon yet");
        return 
      }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  console.log("Stats:");
  for (const item of pokemon.stats) {
    console.log(`  -${item.stat.name}: ${item.base_stat}`);
  }

  
  console.log("Types:");
  for (const item of pokemon.types) {
    console.log(`  - ${item.type.name}`);
  }
}
      
    



