import { State } from "./state.js";

export function commandHelp(state: State): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    console.log("");

    for (const cmdName in state.commands) {
        const cmd = state.commands[cmdName];
        console.log(`${cmd.name}: ${cmd.description}`); 
    }
}