import { generateReadme } from "../services/generator.js";
import { ParsedArgs } from "./parser.js";

export async function dispatch(
  args: ParsedArgs,
  generator = generateReadme,
): Promise<string> {
  const { command, flags, options, positionals } = args;

  if (!command) throw new Error(`MissingCommand: Please provide a command.`);

  if (command !== "generate")
    throw new Error(
      `UnknownCommand: '${command}' is not a recognized command.`,
    );

  const dir = positionals[0] || ".";

  const result = await generator(dir);

  return `Successfully generated README.md. Components rendered: ${result}`;
}
