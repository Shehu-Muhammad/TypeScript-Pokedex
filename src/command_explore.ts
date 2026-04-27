import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args[0] === undefined) {
        console.log("Please provide an area to explore. Usage: explore <area-name>");
        return;
    }
    const areaName = args[0];
    console.log(`Exploring ${areaName}...`);

    const areaData = await state.pokeAPI.exploreLocation(areaName);
    console.log(`Found Pokemon:`);
    for (const encounter of areaData.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}