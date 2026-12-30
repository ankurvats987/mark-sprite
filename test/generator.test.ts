import assert from "node:assert/strict";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, test } from "node:test";
import { config } from "../src/services/config.js";
import { generateReadme } from "../src/services/generator.js";
import { createTempDir } from "./helpers.js";

describe("README Generator", () => {
  test("TC - 1: Successful README generation", async (t) => {
    const rootDir = await createTempDir(t);

    const expectedSource =
      "# Hello World\n\n<Hero />\n\nWelcome to my profile.\n\n<Footer />\n\n<Hero />";

    const expectedOutput =
      "# Hello World\n\n![Hero](./assets/Hero.svg)\n\nWelcome to my profile.\n\n![Footer](./assets/Footer.svg)\n\n![Hero](./assets/Hero.svg)";

    // Create mock README.source.md

    await writeFile(join(rootDir, config.sourceFile), expectedSource);

    // Only 2 components should have been rendered

    const count = await generateReadme({ rootDir }); // Create README.md
    assert.strictEqual(count, 2);

    // Content should match

    const actualOutput = await readFile(
      join(rootDir, config.outputFile),
      "utf-8",
    );
    assert.strictEqual(actualOutput, expectedOutput);

    // Only 2 assets should have been generated

    const assets = await readdir(join(rootDir, config.assetsDir));
    assert.strictEqual(assets.length, 2);

    const heroSVG = await readFile(
      join(rootDir, config.assetsDir, `Hero.${config.extension}`),
      "utf-8",
    );
    const footerSVG = await readFile(
      join(rootDir, config.assetsDir, `Footer.${config.extension}`),
      "utf-8",
    );

    // Both assets should contain valid SVG code
    assert.match(heroSVG, /<svg\b/);
    assert.match(footerSVG, /<svg\b/);

    const actualSource = await readFile(
      join(rootDir, config.sourceFile),
      "utf-8",
    );

    // Original README.source.md should be unchanged
    assert.strictEqual(actualSource, expectedSource);
  });

  test("TC - 2: Failed README generation", async (t) => {
    const rootDir = await createTempDir(t);

    let expectedSource = "# Hello World\n\n<Hero />\n\n<Footer />";
    const expectedOutput =
      "# Hello World\n\n![Hero](./assets/Hero.svg)\n\n![Footer](./assets/Footer.svg)";

    // Generate README.source.md and README.md

    await writeFile(join(rootDir, config.sourceFile), expectedSource);
    await writeFile(join(rootDir, config.outputFile), expectedOutput);

    // Generator should reject the corrupted source markdown

    expectedSource = "# Hello World\n\n<Hero />\n\n<Unknown />";

    await writeFile(join(rootDir, config.sourceFile), expectedSource);
    await assert.rejects(generateReadme({ rootDir }), /ComponentNotFound/);

    // README.md should be unchanged

    const actualOutput = await readFile(
      join(rootDir, config.outputFile),
      "utf-8",
    );
    assert.strictEqual(actualOutput, expectedOutput);

    // Asset directory should not get created

    await assert.rejects(readdir(join(rootDir, config.assetsDir)), {
      code: "ENOENT",
    });

    // README.source.md should be unchanged even if it contains error

    const actualSource = await readFile(
      join(rootDir, config.sourceFile),
      "utf-8",
    );
    assert.strictEqual(actualSource, expectedSource);
  });

  const source = "# Hello World\n\n<Hero />\n\n<Footer />";
  const expected =
    "# Hello World\n\n![Hero](./assets/Hero.svg)\n\n![Footer](./assets/Footer.svg)";

  test("TC - 3: Custom Input File", async (t) => {
    const rootDir = await createTempDir(t);

    const input = {
      rootDir,
      inputFile: "custom.md",
    };

    // Create custom.md
    await writeFile(join(rootDir, input.inputFile), source);

    // Test - 1
    const count = await generateReadme(input);
    assert.deepStrictEqual(count, 2);

    // Test - 2
    const output = await readFile(join(rootDir, config.outputFile), "utf-8");
    assert.deepStrictEqual(output, expected);

    // Test - 3: Source remains unchanged
    const sourceAfter = await readFile(join(rootDir, input.inputFile), "utf-8");
    assert.deepStrictEqual(sourceAfter, source);
  });

  test("TC - 4: Custom Output File", async (t) => {
    const rootDir = await createTempDir(t);

    const input = {
      rootDir,
      outputFile: "profile.md",
    };

    // Create README.source.md
    await writeFile(join(rootDir, config.sourceFile), source);

    // Test - 1
    const count = await generateReadme(input);
    assert.deepStrictEqual(count, 2);

    // Test - 2
    const output = await readFile(join(rootDir, input.outputFile), "utf-8");
    assert.deepStrictEqual(output, expected);

    // Test - 3: Source remains unchanged
    const sourceAfter = await readFile(
      join(rootDir, config.sourceFile),
      "utf-8",
    );
    assert.deepStrictEqual(sourceAfter, source);

    // Test - 4: README.md file was not created
    await assert.rejects(readdir(join(rootDir, config.outputFile)), {
      code: "ENOENT",
    });
  });

  test("TC - 5: Both custom filenames", async (t) => {
    const rootDir = await createTempDir(t);

    const input = {
      rootDir,
      inputFile: "a.md",
      outputFile: "b.md",
    };

    // Create a.md
    await writeFile(join(rootDir, input.inputFile), source);

    // Test - 1
    const count = await generateReadme(input);
    assert.deepStrictEqual(count, 2);

    // Test - 2
    const output = await readFile(join(rootDir, input.outputFile), "utf-8");
    assert.deepStrictEqual(output, expected);

    // Test - 3: Source file remains unchanged
    const sourceAfter = await readFile(join(rootDir, input.inputFile), "utf-8");
    assert.deepStrictEqual(sourceAfter, source);

    // Test - 4: Neither default markdowns was created
    await assert.rejects(readdir(join(rootDir, config.sourceFile)));
    await assert.rejects(readdir(join(rootDir, config.outputFile)));
  });

  test("TC - 6: Identical input and output paths", async (t) => {
    const rootDir = await createTempDir(t);

    const input = {
      rootDir,
      inputFile: "a.md",
      outputFile: "a.md",
    };

    // Create a.md
    await writeFile(join(rootDir, input.inputFile), source);

    // Test - 1
    await assert.rejects(() => generateReadme(input), {
      message:
        "InvalidOutputPath: Input and output cannot refer to the same file.",
    });

    // Test - 2: Source file remains unchanged
    const sourceAfter = await readFile(join(rootDir, input.inputFile), "utf-8");
    assert.deepStrictEqual(sourceAfter, source);

    // Test - 3: Assets directory was not created
    await assert.rejects(readdir(join(rootDir, config.assetsDir)), {
      code: "ENOENT",
    });
  });

  test("TC - 7: Equivalent input and output paths", async (t) => {
    const rootDir = await createTempDir(t);

    const input = {
      rootDir,
      inputFile: "./a.md",
      outputFile: "a.md",
    };

    // Create a.md
    await writeFile(join(rootDir, input.inputFile), source);

    // Test - 1
    await assert.rejects(() => generateReadme(input), {
      message:
        "InvalidOutputPath: Input and output cannot refer to the same file.",
    });

    // Test - 2: Source file remains unchanged
    const sourceAfter = await readFile(join(rootDir, input.inputFile), "utf-8");
    assert.deepStrictEqual(sourceAfter, source);

    // Test - 3: Assets directory was not created
    await assert.rejects(readdir(join(rootDir, config.assetsDir)), {
      code: "ENOENT",
    });
  });

  test("TC - 8: Progress messages reflect custom filenames", async (t) => {
    const rootDir = await createTempDir(t);

    const calls: string[] = [];

    const report = (message: string) => calls.push(message);

    const input = {
      rootDir,
      inputFile: "custom.md",
      outputFile: "profile.md",
      report,
    };

    // Create a.md
    await writeFile(join(rootDir, input.inputFile), source);

    // Test - 1
    const count = await generateReadme(input);
    assert.deepStrictEqual(count, 2);

    // Test - 2
    assert.deepStrictEqual(calls, [
      "Reading custom.md...",
      "Compiling components...",
      "Transforming Markdown...",
      "Writing SVG assets...",
      "Writing profile.md...",
    ]);
  });
});
