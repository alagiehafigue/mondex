import type { State } from "./state.js";

export function CleanInput(input: string): string[] {
  return input
          .toLowerCase()
          .trim()
          .split(" ")
          .filter((word) => word !== "")
}

export function startREPL(state: State){
  const {readline, commands} = state;

readline.prompt();

readline.on("line", async (line) => {
    const words = CleanInput(line);

    if (words.length === 0){
      readline.prompt();
      return
    }

    const commandName = words[0];
    const cmd = commands[commandName];

    if (!cmd){
      console.log("Unknown command");
      readline.prompt();
      return;
    }

    try {
      await cmd.callback(state, ...words.slice(1));
      
    } catch (e) {
        console.log(e instanceof Error? e.message: e);
        
    }
   
    readline.prompt();
})

}

