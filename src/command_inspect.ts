import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please specify the name of the Pokemon you want to inspect.");
        return;
    }
    const pokemonName = args[0].toLowerCase();
    const pokemon = state.caughtPokemon[pokemonName];
    if (!pokemon) {
        console.log(`You have not caught that Pokemon`);
        return;
    }
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (const stat of pokemon.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    console.log(` - ${pokemon.types.map(t => t.type.name).join("\n - ")}`);
}