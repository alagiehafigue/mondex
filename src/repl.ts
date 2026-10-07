import readline from "node:readline"
import { getCommands } from "./commands.js";

export function CleanInput(input: string): string[] {
  return input
          .toLowerCase()
          .trim()
          .split(" ")
          .filter((word) => word !== "")
}

export function startREPL(){
  const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > "

})

const command = getCommands();

r1.prompt();

r1.on("line", (line) => {
    const words = CleanInput(line);

    if (words.length === 0){
      r1.prompt();
      return
    }

    const commandName = words[0];
    const cmd = command[commandName];

    if (!cmd){
      console.log("Unknown Command");
      r1.prompt();
      return;
    }

    try {
      cmd.callback(command);
      
    } catch (e) {
        console.log(e instanceof Error? e.message: e);
        
    }




   
    r1.prompt();
})

}

