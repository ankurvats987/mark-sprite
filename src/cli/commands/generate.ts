import { config } from "../../services/config.js";
import { GeneratorConfig } from "../../services/generator.js";
import { ParsedArgs } from "../parser.js";

export type Generator = (conifg: GeneratorConfig) => Promise<number>;

export async function handleGenerate(args: ParsedArgs, generator: Generator) {
  const { flags, options, positionals } = args;

  if (positionals.length > 1)
    throw new Error(
      `TooManyArguments: 'generate' accepts at most 1 positional argument, received ${positionals.length}.`,
    );

  const rootDir = positionals[0] || ".";

  const report = flags.some((f) => f === "verbose") ? console.error : undefined;

  const inputFile = options?.input || config.sourceFile;
  const outputFile = options?.output || config.outputFile;

  const result = await generator({ rootDir, inputFile, outputFile, report });

  return `Successfully generated ${outputFile}. Components rendered: ${result}`;
}
