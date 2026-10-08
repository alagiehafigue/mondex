import type { CLICommand } from "./state.js";
import type { State } from "./state.js";
export async function commandExit({readline, commands}: State){
  console.log("Closing the Pokedex... Goodbye!");
  readline.close();
  process.exit(0);
}