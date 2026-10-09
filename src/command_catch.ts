
import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]){
  
  if (args.length === 0){
    console.log("Error: Please provide a pokemon name.")
    return 
  }

  const pokemonName = args[0].toLowerCase();
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeapi.getPokemon(pokemonName);
    const baseExp = pokemon.base_experience || 100;

    const catchChance = Math.max(0.05, 1 - (baseExp / 100))
    const roll = Math.random()

    if (roll <= catchChance){
      console.log(`${pokemon.name} was caught!`);

      state.pokedex[pokemon.name] = pokemon;
    }else{
      console.log(`${pokemon.name} escaped!`)
    }
  } catch (e) {
    console.log(`Could not catch ${pokemonName}. Make sure the name is spelled correctly.`);
    
  }


}