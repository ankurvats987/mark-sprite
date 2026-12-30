import { readFile } from "node:fs/promises";

export async function getVersion() {
  const path = new URL("../../../package.json", import.meta.url);

  const data = await readFile(path, "utf-8");

  const packageObj = JSON.parse(data);

  const version = packageObj.version;

  return version;
}
