import type { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapBack.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands(): Record<string, CLICommand> {
    return {
        "exit": {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        "help": {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        "map": {
            name: "map",
            description: "Displays the names of 20 locations in the Pokemon world",
            callback: commandMap,
        },
        "mapb": {
            name: "mapb",
            description: "Displays the names of the previous 20 locations in the Pokemon world",
            callback: commandMapBack,
        },
        "explore": {
            name: "explore",
            description: "Lists all the Pokemon in a given area",
            callback: commandExplore,
        },
        "catch": {
            name: "catch",
            description: "Attempt to catch a Pokemon",
            callback: commandCatch,
        },
        "inspect": {
            name: "inspect",
            description: "Inspect a caught Pokemon",
            callback: commandInspect,
        },
        "pokedex": {
            name: "pokedex",
            description: "Displays the names of all the Pokemon you have caught",
            callback: commandPokedex,
        },
    };
}