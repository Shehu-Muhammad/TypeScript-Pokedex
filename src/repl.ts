import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    const words = input.trim().toLowerCase().split(" ");
    return words.filter(word => word.length > 0);
}

export function startREPL(state: State): void {
    state.readline.prompt();

    state.readline.on('line', (line) => {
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
            cmd.callback(state);
        } catch (error: unknown) {
            console.error(`{error}`);
        }

        state.readline.prompt();
    })

}