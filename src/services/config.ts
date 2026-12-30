import { join } from "node:path";
import { GeneratorConfig } from "./generator.js";

export const config = {
  assetsDir: "assets",
  sourceFile: "README.source.md",
  outputFile: "README.md",
  extension: "svg",
} as const;

export const componentParseRg = /^<([a-zA-Z]+)\s*\/>$/gm;

export function getAssetPath(name: string): string {
  return `./${config.assetsDir}/${name}.${config.extension}`;
}
