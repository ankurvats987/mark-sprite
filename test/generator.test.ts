import assert from "node:assert/strict";
import { test, TestContext } from "node:test";
import { createTempDir } from "./helpers.js";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { config } from "../src/services/config.js";
import { generateReadme } from "../src/services/generator.js";

test("Successful README generation", async (t) => {
  const dir = await createTempDir(t);

  const expectedSource =
    "# Hello World\n\n<Hero />\n\nWelcome to my profile.\n\n<Footer />\n\n<Hero />";

  const expectedOutput =
    "# Hello World\n\n![Hero](./assets/Hero.svg)\n\nWelcome to my profile.\n\n![Footer](./assets/Footer.svg)\n\n![Hero](./assets/Hero.svg)";

  // Create mock README.source.md

  await writeFile(join(dir, config.sourceFile), expectedSource);

  // Only 2 components should have been rendered

  const count = await generateReadme(dir); // Create README.md
  assert.strictEqual(count, 2);

  // Content should match

  const actualOutput = await readFile(join(dir, config.outputFile), "utf-8");
  assert.strictEqual(actualOutput, expectedOutput);

  // Only 2 assets should have been generated

  const assets = await readdir(join(dir, config.assetsDir));
  assert.strictEqual(assets.length, 2);

  const heroSVG = await readFile(
    join(dir, config.assetsDir, `Hero.${config.extension}`),
    "utf-8",
  );
  const footerSVG = await readFile(
    join(dir, config.assetsDir, `Footer.${config.extension}`),
    "utf-8",
  );

  // Both assets should contain valid SVG code
  assert.match(heroSVG, /<svg\b/);
  assert.match(footerSVG, /<svg\b/);

  const actualSource = await readFile(join(dir, config.sourceFile), "utf-8");

  // Original README.source.md should be unchanged
  assert.strictEqual(actualSource, expectedSource);
});

test("Failed README generation", async (t) => {
  const dir = await createTempDir(t);

  let expectedSource = "# Hello World\n\n<Hero />\n\n<Footer />";
  const expectedOutput =
    "# Hello World\n\n![Hero](./assets/Hero.svg)\n\n![Footer](./assets/Footer.svg)";

  // Generate README.source.md and README.md

  await writeFile(join(dir, config.sourceFile), expectedSource);
  await writeFile(join(dir, config.outputFile), expectedOutput);

  // Generator should reject the corrupted source markdown

  expectedSource = "# Hello World\n\n<Hero />\n\n<Unknown />";

  await writeFile(join(dir, config.sourceFile), expectedSource);
  await assert.rejects(generateReadme(dir), /ComponentNotFound/);

  // README.md should be unchanged

  const actualOutput = await readFile(join(dir, config.outputFile), "utf-8");
  assert.strictEqual(actualOutput, expectedOutput);

  // Asset directory should not get created

  await assert.rejects(readdir(join(dir, config.assetsDir)), {
    code: "ENOENT",
  });

  // README.source.md should be unchanged even if it contains error

  const actualSource = await readFile(join(dir, config.sourceFile), "utf-8");
  assert.strictEqual(actualSource, expectedSource);
});
