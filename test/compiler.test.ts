import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { compileSource } from "../src/services/compiler.js";

// Factory for renderer
function createFakeRenderer() {
  const calls: string[] = [];

  const render = async (name: string): Promise<string> => {
    calls.push(name);
    return `<svg>${name}</svg>`;
  };

  return { render, calls };
}

describe("Component Compiler", () => {
  test("Single Component", async () => {
    const { render, calls } = createFakeRenderer();
    const source = "<Hero />";

    const result = await compileSource(source, render);

    assert.strictEqual(result.size, 1);

    assert.strictEqual(result.get("Hero"), "<svg>Hero</svg>");
  });

  test("Multiple Components", async () => {
    const { render, calls } = createFakeRenderer();
    const source = "<Hero />\n<Footer />";

    const result = await compileSource(source, render);

    assert.strictEqual(result.size, 2);

    assert.strictEqual(result.get("Hero"), "<svg>Hero</svg>");
    assert.strictEqual(result.get("Footer"), "<svg>Footer</svg>");
  });

  test("Duplicate Components", async () => {
    const { render, calls } = createFakeRenderer();
    const source = "<Hero />\n<Footer />\n<Hero />";

    const result = await compileSource(source, render);

    assert.strictEqual(result.size, 2);

    assert.strictEqual(calls.length, 2);

    assert.strictEqual(result.get("Hero"), "<svg>Hero</svg>");
    assert.strictEqual(result.get("Footer"), "<svg>Footer</svg>");

    assert.deepEqual([...calls].sort(), ["Footer", "Hero"]);
  });

  test("Empty Input", async () => {
    const { render, calls } = createFakeRenderer();
    const source = "";

    const result = await compileSource(source, render);

    assert.strictEqual(result.size, 0);

    assert.strictEqual(calls.length, 0);

    assert.deepEqual(result, new Map([]));
  });

  test("Renderer Failure", async () => {
    const failingRenderer = async () => {
      throw new Error("Failed to render component");
    };

    const source = "<Hero/>";

    const result = compileSource(source, failingRenderer);

    await assert.rejects(async () => result, {
      message: "Failed to render component",
    });
  });
});
