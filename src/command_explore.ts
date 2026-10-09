import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]){
  const areaName = args[0];

  try {
    if (!areaName){
      throw new Error("You must provide a location name")
    } 
  } catch (e) {
    if (e instanceof Error){
      console.log("Error: ", e.message)
    } 
    return 
  }

  console.log(`Exploring ${areaName}`);

  const location = await state.pokeapi.fetchLocation(areaName);

  console.log("Found Pokemon:");

  for (const item of location.pokemon_encounters){
    console.log(` - ${item.pokemon.name}`);
  }

  
}