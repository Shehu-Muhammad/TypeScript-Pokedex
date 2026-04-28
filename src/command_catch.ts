import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    if (args[0] === undefined) {
        console.log("Please specify a Pokemon to catch.");
        return;
    }
    const pokemonName = args[0];
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const pokemonData = await state.pokeAPI.fetchPokemon(pokemonName);
    const difficulty = pokemonData.base_experience; // higher = harder
    const roll = Math.floor(Math.random() * difficulty);
    if (roll > 50) {
        console.log(`${pokemonName} escaped!`);
    } else {
        console.log(`${pokemonName} was caught!`);
        state.caughtPokemon[pokemonName] = pokemonData;
    }
}