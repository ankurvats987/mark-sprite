import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, test } from "node:test";
import { config } from "../src/services/config.js";
import { writeAssets, writeMarkdown } from "../src/services/writer.js";
import { createTempDir } from "./helpers.js";

describe("Filesystem Writer", () => {
  test("Write Markdown", async (t) => {
    const dir = await createTempDir(t);

    const markdown = "# Hello World";

    await writeMarkdown(markdown, dir, config.outputFile);

    const output = await readFile(join(dir, config.outputFile), "utf-8");

    assert.strictEqual(output, "# Hello World");
  });

  test("Write Single Asset", async (t) => {
    const dir = await createTempDir(t);

    const sampleComponents = new Map([["Hero", "<svg>Hero</svg>"]]);

    await writeAssets(sampleComponents, dir);

    const output = await readFile(
      join(dir, config.assetsDir, `Hero.${config.extension}`),
      "utf-8",
    );

    assert.strictEqual(output, "<svg>Hero</svg>");
  });

  test("Write Multiple Assets", async (t) => {
    const dir = await createTempDir(t);

    const sampleComponents = new Map([
      ["Hero", "<svg>Hero</svg>"],
      ["Footer", "<svg>Footer</svg>"],
    ]);

    await writeAssets(sampleComponents, dir);

    const hero = await readFile(
      join(dir, config.assetsDir, `Hero.${config.extension}`),
      "utf-8",
    );

    const footer = await readFile(
      join(dir, config.assetsDir, `Footer.${config.extension}`),
      "utf-8",
    );

    assert.strictEqual(hero, "<svg>Hero</svg>");

    assert.strictEqual(footer, "<svg>Footer</svg>");
  });

  test("Empty Component Map", async (t) => {
    const dir = await createTempDir(t);

    const sampleComponents = new Map<string, string>();

    await writeAssets(sampleComponents, dir);

    const output = await readdir(join(dir, config.assetsDir));

    assert.strictEqual(output.length, 0);
  });

  test("Overwrite Asset", async (t) => {
    const dir = await createTempDir(t);

    const input1 = new Map([["Hero", "<svg>Old</svg>"]]);
    const input2 = new Map([["Hero", "<svg>New</svg>"]]);

    await writeAssets(input1, dir);

    await writeAssets(input2, dir);

    const output = await readFile(
      join(dir, config.assetsDir, `Hero.${config.extension}`),
      "utf-8",
    );

    assert.strictEqual(output, "<svg>New</svg>");
  });
});
