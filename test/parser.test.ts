import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { parseComponents } from "../src/services/parser.js";

describe("Markdown Parser", () => {
  test("Single Component", () => {
    const source = "<Hero />";

    const result = parseComponents(source);

    assert.deepEqual(result, ["Hero"]);
  });

  test("No Whitespace", () => {
    const source = "<Hero/>";

    const result = parseComponents(source);

    assert.deepEqual(result, ["Hero"]);
  });

  test("Multiple Components", () => {
    const source = "<Hero />\n<Footer />";

    const result = parseComponents(source);

    assert.deepEqual(result, ["Hero", "Footer"]);
  });

  test("Ordinary Markdown", () => {
    const source = "# Hello World";

    const result = parseComponents(source);

    assert.deepEqual(result, []);
  });

  test("Empty Input", () => {
    const source = "";

    const result = parseComponents(source);

    assert.deepEqual(result, []);
  });

  test("Duplicate Components", () => {
    const source = "<Hero />\n<Hero />";

    const result = parseComponents(source);

    assert.deepEqual(result, ["Hero", "Hero"]);
  });
});
