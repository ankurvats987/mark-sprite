import { rm, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type TestContext } from "node:test";
import { config } from "../src/services/config.js";

export async function createTempDir(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), "marksprite-"));

  // Cleanup after test is finished (success or failure)
  t.after(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  return dir;
}
