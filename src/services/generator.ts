import { join, resolve } from "node:path";
import { config } from "./config.js";
import { readFile, realpath } from "node:fs/promises";
import { compileSource } from "./compiler.js";
import { transformMarkdown } from "./transformer.js";
import { writeAssets, writeMarkdown } from "./writer.js";
import { getRegistry } from "./config-loader.js";
import { renderComponent } from "./renderer.js";

export type GeneratorConfig = {
  rootDir?: string;
  inputFile?: string;
  outputFile?: string;
  report?: (message: string) => void;
};

export async function generateReadme({
  rootDir = ".",
  inputFile = config.sourceFile,
  outputFile = config.outputFile,
  report,
}: GeneratorConfig = {}) {
  if (resolve(inputFile) === resolve(outputFile))
    throw new Error(
      "InvalidOutputPath: Input and output cannot refer to the same file.",
    );

  report?.(`Reading ${inputFile}...`);
  const source = await readFile(join(rootDir, inputFile), "utf-8");

  report?.("Building registry and passing it to the renderer...");
  const registry = await getRegistry(rootDir);
  const render = async (name: string) => {
    return await renderComponent(name, registry);
  };

  report?.("Compiling components...");
  const renderedComponents = await compileSource(source, render);

  report?.("Transforming Markdown...");
  const output = transformMarkdown(source, renderedComponents);

  report?.("Writing SVG assets...");
  await writeAssets(renderedComponents, rootDir);

  report?.(`Writing ${outputFile}...`);
  await writeMarkdown(output, rootDir, outputFile);

  return renderedComponents.size;
}
