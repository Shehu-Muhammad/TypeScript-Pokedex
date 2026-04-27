import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    const words = input.trim().toLowerCase().split(" ");
    return words.filter(word => word.length > 0);
}

export async function startREPL(state: State, ...args: string[]): Promise<void> {
    state.readline.prompt();

    state.readline.on('line', async (line) => {
        const input = cleanInput(line);
        if (input.length === 0) {
            state.readline.prompt();
            return;
        }

        const commandName = input[0];
        const commands = state.commands;
        const cmd = commands[commandName];

        if (!cmd) {
            console.log('Unknown command');
            state.readline.prompt();
            return;
        }

        try {
            const args = input.slice(1);
            await cmd.callback(state, ...args);
        } catch (err) {
            console.error(`Error: ${(err as Error).message}`);
        }

        state.readline.prompt();
    })

}