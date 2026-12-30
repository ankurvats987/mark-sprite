import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { transformMarkdown } from "../src/services/transformer.js";

const renderedComponents = new Map([
  ["Hero", "<svg>Hero</svg>"],
  ["Footer", "<svg>Footer</svg>"],
]);

describe("Markdown Transformer", () => {
  test("Single Component", () => {
    const source = "<Hero />";

    const result = transformMarkdown(source, renderedComponents);

    assert.strictEqual(result, "![Hero](./assets/Hero.svg)");
  });

  test("Multiple Components", () => {
    const source = "<Hero />\n<Footer />";

    const result = transformMarkdown(source, renderedComponents);

    assert.strictEqual(
      result,
      "![Hero](./assets/Hero.svg)\n![Footer](./assets/Footer.svg)",
    );
  });

  test("Ordinary Markdown", () => {
    const source = "# Hello World";

    const result = transformMarkdown(source, renderedComponents);

    assert.strictEqual(result, "# Hello World");
  });

  test("Mixed content", () => {
    const source = "# Hello\n<Hero />\nWelcome";

    const result = transformMarkdown(source, renderedComponents);

    assert.strictEqual(result, "# Hello\n![Hero](./assets/Hero.svg)\nWelcome");
  });

  test("Duplicate Components", () => {
    const source = "<Hero />\n<Hero />";

    const result = transformMarkdown(source, renderedComponents);

    assert.strictEqual(
      result,
      "![Hero](./assets/Hero.svg)\n![Hero](./assets/Hero.svg)",
    );
  });

  test("Missing Component", async () => {
    const source = "<Unknown />";

    assert.throws(
      () => transformMarkdown(source, renderedComponents),
      Error(`MissingRenderedComponent: No rendered SVG found for <Unknown />.`),
    );
  });
});
