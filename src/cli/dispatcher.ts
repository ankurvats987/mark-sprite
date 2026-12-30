import { generateReadme } from "../services/generator.js";
import { handleGenerate } from "./commands/generate.js";
import { getHelp } from "./flags/help.js";
import { getVersion } from "./flags/version.js";
import { ParsedArgs } from "./parser.js";
import { supportedCmds } from "./registry.js";

// Precedence: Unknown command > Explicit help > Version > Missing command > Execution

export async function dispatch(
  args: ParsedArgs,
  generator = generateReadme,
): Promise<string> {
  const { command, flags } = args;

  if (command && !supportedCmds.has(command))
    throw new Error(
      `UnknownCommand: '${command}' is not a recognized command.`,
    );

  if (command === "help" || flags.includes("help")) {
    return getHelp(args);
  }

  if (flags.includes("version")) return getVersion();

  if (!command) return getHelp(args);

  return await handleGenerate(args, generator);
}
