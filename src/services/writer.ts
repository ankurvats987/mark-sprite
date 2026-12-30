import { mkdir, writeFile } from "node:fs/promises";
import { config, getAssetPath } from "./config.js";
import { join } from "node:path";

// Write svg files of every component registered

export async function writeAssets(
  renderedComponents: Map<string, string>,
  rootDir = ".",
): Promise<void> {
  // Create folder if it does not exist.
  await mkdir(join(rootDir, config.assetsDir), { recursive: true });

  // Concurrently saving all assets in the folder.
  await Promise.all(
    Array.from(renderedComponents, async ([component, svg]) =>
      writeFile(join(rootDir, getAssetPath(component)), svg),
    ),
  );
}

export async function writeMarkdown(
  markdown: string,
  rootDir = ".",
  outputFile: string,
): Promise<void> {
  await writeFile(join(rootDir, outputFile), markdown);
}
