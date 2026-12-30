import { config } from "../../services/config.js";
import { ParsedArgs } from "../parser.js";
import { supportedCmds } from "../registry.js";

// Rules:
// 1. If the expression contains the "help" command, there should be only one positional and it should be a recognized command.
//    In case of no positionals, show global menu.
// 2. If the expression contains only "--help" flag, the command present should be a recognized one.
//    In case of no command, show global menu.
// 3. If the expression both "help" and "--help":
//    a. If no positional, show global menu
//    b. If one positional, it should be a recognized command.
//    c. If more than one positionals, throw an error.

const commandMenu: Record<string, string> = {
  generate: `MarkSprite — Generate

Generate Markdown and SVG assets from React components.

USAGE
  marksprite generate [directory] [options]

ARGUMENTS
  directory             Project root directory
                        Default: .

OPTIONS
  --input <file>        Source Markdown file
                        Default: ${config.sourceFile}

  --output <file>       Generated Markdown file
                        Default: ${config.outputFile}

  --verbose             Display generation progress
  --help                Display help for this command

EXAMPLES
  marksprite generate
  marksprite generate ./portfolio
  marksprite generate --verbose
  marksprite generate --input source.md
  marksprite generate --output profile.md
  marksprite generate --input source.md --output profile.md

NOTES
  File paths are relative to the project directory.
  Input and output files must be different.
`.trim(),
  help: getGlobalHelp(),
};

// Let's play some "Get Help"
export function getHelp(args: ParsedArgs): string {
  const { command, positionals } = args;

  if (!command) return getGlobalHelp();

  const targetCommand = positionals[0];

  if (command === "help") {
    if (targetCommand === undefined) return getGlobalHelp();

    if (positionals.length > 1)
      throw new Error(
        `TooManyArguments: 'help' accepts at most 1 positional argument, received ${positionals.length}.`,
      );

    if (!supportedCmds.has(targetCommand))
      throw new Error(
        `UnknownCommand: '${targetCommand}' is not a recognized command.`,
      );

    return getCommandHelp(targetCommand);
  }

  return getCommandHelp(command);
}

function getGlobalHelp(): string {
  const menu = `MarkSprite
Generate GitHub READMEs using React components.

Usage
  marksprite <command> [options]

Commands
  generate     Generate Markdown and SVG assets
  help         Display information about the tool

Global options
  --help       Display help information
  --version    Display installed version

Examples
  marksprite generate
  marksprite generate ./portfolio

Run 'marksprite <command> --help' for more information.`.trim();

  return menu;
}

function getCommandHelp(cmd: string): string {
  return commandMenu[cmd];
}
