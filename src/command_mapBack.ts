import { State } from "./state.js";

export async function commandMapBack(state: State) {
        if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        return;
    }

    const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    
    state.nextLocationsURL = locations.next ?? undefined;
    state.prevLocationsURL = locations.previous ?? undefined;
    
    for (const location of locations.results) {
        console.log(location.name);
    }
}