import type { CLICommand } from "./command.js";
export function commandExit(commads: Record<string, CLICommand>){
  console.log("Closing the Pokedex... Goodbye!");
  process.exit(0);
}