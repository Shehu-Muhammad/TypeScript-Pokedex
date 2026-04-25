import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
    
    state.nextLocationsURL = locations.next ?? undefined;
    state.prevLocationsURL = locations.previous ?? undefined;
    
    for (const location of locations.results) {
        console.log(location.name);
    }
}