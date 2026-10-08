import type { CLICommand } from "./state.js";
import type { State } from "./state.js";

export async function commandHelp({readline, commands}: State){

  console.log("Welcome to the Pokedex!");
  console.log("Usage: \n")

  for (let command in commands){
      console.log(`${commands[command].name}: ${commands[command].description}`);
  }
}