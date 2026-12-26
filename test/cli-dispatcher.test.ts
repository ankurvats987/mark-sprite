import assert from "node:assert/strict";
import { test } from "node:test";
import { dispatch } from "../src/cli/dispatcher.js";

function createFakeGenerator(components: number) {
  const calls: string[] = [];

  const generator = async (dir = ".") => {
    calls.push(dir);
    return components;
  };

  return { generator, calls };
}

test("TC - 1: Generate with default directory", async () => {
  const input = {
    command: "generate",
    flags: [],
    options: {},
    positionals: [],
  };

  const { generator, calls } = createFakeGenerator(2);

  const result = await dispatch(input, generator);

  assert.deepStrictEqual(
    result,
    `Successfully generated README.md. Components rendered: 2`,
  );

  assert.deepStrictEqual(calls, ["."]);
});

test("TC - 2: Generate with default directory", async () => {
  const input = {
    command: "generate",
    flags: [],
    options: {},
    positionals: ["./portfolio"],
  };

  const { generator, calls } = createFakeGenerator(3);
  const dir = input.positionals[0];

  const result = await dispatch(input, generator);

  assert.deepStrictEqual(
    result,
    `Successfully generated README.md. Components rendered: 3`,
  );

  assert.deepStrictEqual(calls, [dir]);
});

test("TC - 3: Unknown command", async () => {
  const input = {
    command: "genrate",
    flags: [],
    options: {},
    positionals: [],
  };

  const { generator, calls } = createFakeGenerator(3);

  await assert.rejects(async () => dispatch(input, generator), {
    message: "UnknownCommand: 'genrate' is not a recognized command.",
  });

  assert.deepStrictEqual(calls, []);
});

test("TC - 4: Missing command", async () => {
  const input = {
    command: undefined,
    flags: [],
    options: {},
    positionals: [],
  };

  const { generator, calls } = createFakeGenerator(3);

  await assert.rejects(async () => dispatch(input, generator), {
    message: "MissingCommand: Please provide a command.",
  });

  assert.deepStrictEqual(calls, []);
});
