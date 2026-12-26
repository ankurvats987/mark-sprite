export type ParsedArgs = {
  command: string | undefined;
  flags: string[];
  options: Record<string, string>;
  positionals: string[];
};

const optionsWithValues = new Set(["input", "output"]);
const booleanFlags = new Set(["verbose", "force", "help", "version"]);

// Grammar Rule for our parser:
// The first argument that isn't a flag, an option or an option's value, before the -- delimiter, is considered the command.

export function parseArgs(args: string[]): ParsedArgs {
  let positionalOnly = false;
  let command = undefined;

  const flags: string[] = [];
  const positionals: string[] = [];
  const options: Record<string, string> = {};

  for (let i = 0; i < args.length; i++) {
    let arg = args[i];

    if (positionalOnly) positionals.push(arg);
    else if (arg === "--") positionalOnly = true;
    else if (arg.startsWith("--")) {
      arg = arg.slice(2);

      const equalsIdx = arg.indexOf("=");

      const option = equalsIdx !== -1 ? arg.slice(0, equalsIdx) : arg;

      if (!optionsWithValues.has(option) && !booleanFlags.has(option)) {
        throw new Error(`UnknownOption: --${option} is not recognized.`);
      }

      if (booleanFlags.has(option)) {
        if (equalsIdx !== -1)
          throw new Error(
            `UnexpectedOptionValue: --${option} does not accept a value.`,
          );

        flags.push(option);
        continue;
      }

      if (Object.hasOwn(options, option)) {
        throw new Error(
          `DuplicateOption: --${option} was provided multiple times.`,
        );
      }

      let value;

      // Checking how the value is provided (Using = or separated by whitespace)
      if (equalsIdx !== -1) {
        value = arg.slice(equalsIdx + 1) || undefined;
      } else {
        value = args[i + 1] || undefined;
        i++;
      }

      if (value === undefined || (equalsIdx === -1 && value.startsWith("--")))
        throw new Error(`MissingOptionValue: --${option} requires a value.`);

      options[option] = value;
    } else if (!command) {
      command = arg;
    } else positionals.push(arg);
  }

  return {
    command,
    flags: [...new Set(flags)],
    positionals,
    options,
  };
}
