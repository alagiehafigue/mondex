import readline from "node:readline"

export function CleanInput(input: string): string[] {
  return input.split(" ");
}

export function startREPL(){
  const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > "

})

r1.prompt();

r1.on("line", (line) => {
    const words = CleanInput(line);

    if (words.length === 0){
      r1.prompt();
      return
    }

    console.log(`Your command was: ${words[0].toLowerCase()}`)
    r1.prompt();
})

}

