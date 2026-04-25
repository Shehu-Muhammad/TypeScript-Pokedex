import { createInterface } from "readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
    const words = input.trim().toLowerCase().split(" ");
    return words.filter(word => word.length > 0);
}

export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'Pokedex > '
    });

    rl.prompt();

    rl.on('line', (line) => {
        const input = cleanInput(line);
        if (input.length === 0) {
            rl.prompt();
            return;
        }

        const commandName = input[0];
        const commands = getCommands();
        const cmd = commands[commandName];

        if (!cmd) {
            console.log('Unknown command');
            rl.prompt();
            return;
        }

        try {
            cmd.callback(commands);
        } catch (error: unknown) {
            console.error(`{error}`);
        }

        rl.prompt();
    })

}