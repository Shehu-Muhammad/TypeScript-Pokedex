import { State } from "./state.js";

export async function commandPokedex(state: State, ...args: string[]): Promise<void> {
    const caughtPokemonNames = Object.keys(state.caughtPokemon);
    if (caughtPokemonNames.length === 0) {
        console.log("You have not caught any Pokemon yet.");
        return;
    }
    console.log("Your Pokemon:");
    for (const name of caughtPokemonNames) {
        console.log(` - ${name}`);
    }
}