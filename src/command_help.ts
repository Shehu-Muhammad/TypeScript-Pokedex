import type { CLICommand } from "./command.js";

export function commandHelp(commands: Record<string, CLICommand>): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    console.log("");

    for (const cmdName in commands) {
        const cmd = commands[cmdName];
        console.log(`${cmd.name}: ${cmd.description}`); 
    }
}