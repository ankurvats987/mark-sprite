import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { dispatch } from "../src/cli/dispatcher.js";
import { GeneratorConfig } from "../src/services/generator.js";

function createFakeGenerator(components: number) {
  const calls: GeneratorConfig[] = [];

  const generator = async (config: GeneratorConfig = {}) => {
    calls.push(config);
    return components;
  };

  return { generator, calls };
}

function assertGenerateHelp(output: string) {
  assert.match(output, /MarkSprite — Generate/);
  assert.match(output, /--input <file>/);
  assert.match(output, /--output <file>/);
  assert.match(output, /marksprite generate .\/portfolio/);
}

function assertGlobalHelp(output: string) {
  assert.match(output, /marksprite <command>/);
  assert.match(output, /--help/);
  assert.match(output, /--version/);
}

describe("CLI Dispatcher", () => {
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

    const expected = {
      rootDir: ".",
      inputFile: "README.source.md",
      outputFile: "README.md",
      report: undefined,
    };

    assert.deepStrictEqual(calls, [expected]);
  });

  test("TC - 2: Generate with custom directory", async () => {
    const input = {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["./portfolio"],
    };

    const { generator, calls } = createFakeGenerator(3);
    const rootDir = input.positionals[0];

    const result = await dispatch(input, generator);

    assert.deepStrictEqual(
      result,
      `Successfully generated README.md. Components rendered: 3`,
    );

    const expected = {
      rootDir,
      inputFile: "README.source.md",
      outputFile: "README.md",
      report: undefined,
    };

    assert.deepStrictEqual(calls, [expected]);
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

    const output = await dispatch(input, generator);

    assertGlobalHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 5: Custom input filename", async () => {
    const input = {
      command: "generate",
      flags: [],
      options: {
        input: "custom.md",
      },
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const result = await dispatch(input, generator);

    assert.deepStrictEqual(
      result,
      `Successfully generated README.md. Components rendered: 3`,
    );

    const expected = {
      rootDir: ".",
      inputFile: "custom.md",
      outputFile: "README.md",
      report: undefined,
    };

    assert.deepStrictEqual(calls, [expected]);
  });

  test("TC - 6: Custom output filename", async () => {
    const input = {
      command: "generate",
      flags: [],
      options: {
        output: "profile.md",
      },
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const result = await dispatch(input, generator);

    assert.deepStrictEqual(
      result,
      `Successfully generated profile.md. Components rendered: 3`,
    );

    const expected = {
      rootDir: ".",
      inputFile: "README.source.md",
      outputFile: "profile.md",
      report: undefined,
    };

    assert.deepStrictEqual(calls, [expected]);
  });

  test("TC - 7: Both custom filenames with custom directory", async () => {
    const input = {
      command: "generate",
      flags: [],
      options: {
        input: "a.md",
        output: "b.md",
      },
      positionals: ["./portfolio"],
    };

    const { generator, calls } = createFakeGenerator(3);

    const rootDir = input.positionals[0];

    const result = await dispatch(input, generator);

    assert.deepStrictEqual(
      result,
      `Successfully generated b.md. Components rendered: 3`,
    );

    const expected = {
      rootDir,
      inputFile: "a.md",
      outputFile: "b.md",
      report: undefined,
    };

    assert.deepStrictEqual(calls, [expected]);
  });

  test("TC - 8: Verbose mode enabled", async () => {
    const input = {
      command: "generate",
      flags: ["verbose"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const result = await dispatch(input, generator);

    assert.deepStrictEqual(
      result,
      `Successfully generated README.md. Components rendered: 3`,
    );

    const expected = {
      rootDir: ".",
      inputFile: "README.source.md",
      outputFile: "README.md",
      report: console.error,
    };

    assert.deepStrictEqual(calls, [expected]);
    assert.strictEqual(typeof calls[0].report, "function");
  });

  test("TC - 9: Verbose mode disabled", async () => {
    const input = {
      command: "generate",
      flags: [],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const result = await dispatch(input, generator);

    assert.deepStrictEqual(
      result,
      `Successfully generated README.md. Components rendered: 3`,
    );

    const expected = {
      rootDir: ".",
      inputFile: "README.source.md",
      outputFile: "README.md",
      report: undefined,
    };

    assert.deepStrictEqual(calls, [expected]);
    assert.strictEqual(typeof calls[0].report, "undefined");
  });

  test("TC - 10: Global help flag", async () => {
    const input = {
      command: undefined,
      flags: ["help"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGlobalHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 11: Standalone help command", async () => {
    const input = {
      command: "help",
      flags: [],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGlobalHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 12: Help command with valid target command", async () => {
    const input = {
      command: "help",
      flags: [],
      options: {},
      positionals: ["generate"],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGenerateHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 13: Generate command with help flag", async () => {
    const input = {
      command: "generate",
      flags: ["help"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGenerateHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 14: Help command with redundant help flag", async () => {
    const input = {
      command: "help",
      flags: ["help"],
      options: {},
      positionals: ["generate"],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGenerateHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 15: Help command targeting itself", async () => {
    const input = {
      command: "help",
      flags: [],
      options: {},
      positionals: ["help"],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGlobalHelp(output);
    assert.deepStrictEqual(calls, []);
  });

  test("TC - 16: Help command with unknown target command", async () => {
    const input = {
      command: "help",
      flags: [],
      options: {},
      positionals: ["unknown"],
    };

    const { generator, calls } = createFakeGenerator(3);

    await assert.rejects(async () => dispatch(input, generator), {
      message: "UnknownCommand: 'unknown' is not a recognized command.",
    });

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 17: Help command with excessive positional arguments", async () => {
    const input = {
      command: "help",
      flags: [],
      options: {},
      positionals: ["generate", "extra"],
    };

    const { generator, calls } = createFakeGenerator(3);

    await assert.rejects(async () => dispatch(input, generator), {
      message:
        "TooManyArguments: 'help' accepts at most 1 positional argument, received 2.",
    });

    assert.deepStrictEqual(calls, []);
  });

  // Ex. - marksprite --help generate --verbose ./portfolio
  test("TC - 18: Help flag takes precedence over generation", async () => {
    const input = {
      command: "generate",
      flags: ["verbose", "help"],
      options: {},
      positionals: ["./portfolio"],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGenerateHelp(output);

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 19: Unknown command with help flag", async () => {
    const input = {
      command: "unknown",
      flags: ["help"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    await assert.rejects(async () => dispatch(input, generator), {
      message: "UnknownCommand: 'unknown' is not a recognized command.",
    });

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 20: Generate command with excessive positional arguments", async () => {
    const input = {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["./portfolio", "./another"],
    };

    const { generator, calls } = createFakeGenerator(3);

    await assert.rejects(async () => dispatch(input, generator), {
      message:
        "TooManyArguments: 'generate' accepts at most 1 positional argument, received 2.",
    });

    assert.deepStrictEqual(calls, []);
  });

  test("TC - 21: Standalone version flag", async () => {
    const input = {
      command: undefined,
      flags: ["version"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assert.deepStrictEqual(output, "1.0.0");
    assert.deepStrictEqual(calls, []);
  });

  test("TC - 22: Version flag takes precedence over generation", async () => {
    const input = {
      command: "generate",
      flags: ["version"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assert.deepStrictEqual(output, "1.0.0");
    assert.deepStrictEqual(calls, []);
  });

  test("TC - 23: Help takes precedence over version", async () => {
    const input = {
      command: undefined,
      flags: ["version", "help"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGlobalHelp(output);
    assert.deepStrictEqual(calls, []);
  });

  test("TC - 24: Version flag with unknown command", async () => {
    const input = {
      command: "unknown",
      flags: ["version"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    await assert.rejects(async () => dispatch(input, generator), {
      message: "UnknownCommand: 'unknown' is not a recognized command.",
    });
    assert.deepStrictEqual(calls, []);
  });

  test("TC - 25: Version flag alongside verbose flag", async () => {
    const input = {
      command: undefined,
      flags: ["version", "verbose"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assert.deepStrictEqual(output, "1.0.0");
    assert.deepStrictEqual(calls, []);
  });

  test("TC - 26: Command-specific help takes precedence over version", async () => {
    const input = {
      command: "generate",
      flags: ["version", "help"],
      options: {},
      positionals: [],
    };

    const { generator, calls } = createFakeGenerator(3);

    const output = await dispatch(input, generator);

    assertGenerateHelp(output);
    assert.deepStrictEqual(calls, []);
  });
});
