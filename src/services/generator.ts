import { join } from "node:path";
import { config } from "./config.js";
import { readFile } from "node:fs/promises";
import { compileSource } from "./compiler.js";
import { transformMarkdown } from "./transformer.js";
import { writeAssets, writeMarkdown } from "./writer.js";

export async function generateReadme(rootDir = ".") {
  const source = await readFile(join(rootDir, config.sourceFile), "utf-8");

  const renderedComponents = await compileSource(source);
  const output = transformMarkdown(source, renderedComponents);

  await writeAssets(renderedComponents, rootDir);
  await writeMarkdown(output, rootDir);

  return renderedComponents.size;
}
