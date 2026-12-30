import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { parseArgs } from "../src/cli/parser.js";

describe("CLI Argument Parser", () => {
  test("TC - 1: Single Command", () => {
    const input = ["generate"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      positionals: [],
      options: {},
    });
  });

  test("TC - 2: Single Command with Flag", () => {
    const input = ["generate", "--verbose"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose"],
      positionals: [],
      options: {},
    });
  });

  test("TC - 3: Mixed Input", () => {
    const input = ["generate", "./portfolio", "--verbose", "--force"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose", "force"],
      positionals: ["./portfolio"],
      options: {},
    });
  });

  test("TC - 4: Empty Input", () => {
    const input: string[] = [];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: undefined,
      flags: [],
      positionals: [],
      options: {},
    });
  });

  test("TC - 5: End of Options", () => {
    const input = ["generate", "--verbose", "--", "--force"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose"],
      positionals: ["--force"],
      options: {},
    });
  });

  test("TC - 6: Multiple positional arguments after delimiter", () => {
    const input = ["generate", "--", "--verbose", "--force", "hello.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      positionals: ["--verbose", "--force", "hello.md"],
      options: {},
    });
  });

  test("TC - 7: Repeated delimiter", () => {
    const input = ["generate", "--", "--", "--verbose"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      positionals: ["--", "--verbose"],
      options: {},
    });
  });

  test("TC - 8: Single Option", () => {
    const input = ["generate", "--output", "README.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: { output: "README.md" },
      positionals: [],
    });
  });

  test("TC - 9: Mixed arguments", () => {
    const input = [
      "generate",
      "./portfolio",
      "--output",
      "README.md",
      "--verbose",
    ];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose"],
      options: { output: "README.md" },
      positionals: ["./portfolio"],
    });
  });

  test("TC - 10: Multiple options", () => {
    const input = ["generate", "--input", "source.md", "--output", "README.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: {
        input: "source.md",
        output: "README.md",
      },
      positionals: [],
    });
  });

  test("TC - 11: Option after delimiter", () => {
    const input = ["generate", "--", "--output", "README.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["--output", "README.md"],
    });
  });

  test("TC - 12: Missing option value", () => {
    const input = ["generate", "--output"];

    assert.throws(
      () => parseArgs(input),
      Error("MissingOptionValue: --output requires a value."),
    );
  });

  test("TC - 13: Another option instead of a value", () => {
    const input = ["generate", "--output", "--verbose"];

    assert.throws(
      () => parseArgs(input),
      Error("MissingOptionValue: --output requires a value."),
    );
  });

  test("TC - 14: Delimiter instead of an option value", () => {
    const input = ["generate", "--output", "--", "README.md"];

    assert.throws(
      () => parseArgs(input),
      Error("MissingOptionValue: --output requires a value."),
    );
  });

  test("TC - 15: Inline value", () => {
    const input = ["generate", "--output=README.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: { output: "README.md" },
      positionals: [],
    });
  });

  test("TC - 16: Multiple equals signs", () => {
    const input = ["generate", "--output=version=2.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: { output: "version=2.md" },
      positionals: [],
    });
  });

  test("TC - 17: Mixed syntax", () => {
    const input = [
      "generate",
      "--input=source.md",
      "--output",
      "README.md",
      "--verbose",
    ];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose"],
      options: {
        input: "source.md",
        output: "README.md",
      },
      positionals: [],
    });
  });

  test("TC - 18: Empty inline value", () => {
    const input = ["generate", "--output="];

    assert.throws(
      () => parseArgs(input),
      Error("MissingOptionValue: --output requires a value."),
    );
  });

  test("TC - 19: Inline value after delimiter", () => {
    const input = ["generate", "--", "--output=README.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["--output=README.md"],
    });
  });

  test("TC - 20: Value beginning with hyphens", () => {
    const input = ["generate", "--output=--special.md"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: { output: "--special.md" },
      positionals: [],
    });
  });

  test("TC - 21: Empty separated value", () => {
    const input = ["generate", "--output", ""];

    assert.throws(
      () => parseArgs(input),
      Error("MissingOptionValue: --output requires a value."),
    );
  });

  test("TC - 22: Unknown flag", () => {
    const input = ["generate", "--verbsoe"];

    assert.throws(
      () => parseArgs(input),
      Error("UnknownOption: --verbsoe is not recognized."),
    );
  });

  test("TC - 23: Duplicate Option", () => {
    const input = ["generate", "--output", "first.md", "--output=second.md"];

    assert.throws(
      () => parseArgs(input),
      Error("DuplicateOption: --output was provided multiple times."),
    );
  });

  test("TC - 24: Value supplied to a boolean flag", () => {
    const input = ["generate", "--verbose=false"];

    assert.throws(
      () => parseArgs(input),
      Error("UnexpectedOptionValue: --verbose does not accept a value."),
    );
  });

  test("TC - 25: Unknown flag after delimiter", () => {
    const input = ["generate", "--", "--something"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["--something"],
    });
  });

  test("TC - 26: Duplicate boolean flags", () => {
    const input = ["generate", "--verbose", "--force", "--verbose"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose", "force"],
      options: {},
      positionals: [],
    });
  });

  test("TC - 27: Global Help", () => {
    const input = ["--help"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: undefined,
      flags: ["help"],
      options: {},
      positionals: [],
    });
  });

  test("TC - 28: Global version", () => {
    const input = ["--version"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: undefined,
      flags: ["version"],
      options: {},
      positionals: [],
    });
  });

  test("TC - 29: Flag before command", () => {
    const input = ["--verbose", "generate", "./portfolio"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose"],
      options: {},
      positionals: ["./portfolio"],
    });
  });

  test("TC - 30: Flags surrounding a command", () => {
    const input = ["--verbose", "generate", "--force"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: ["verbose", "force"],
      options: {},
      positionals: [],
    });
  });

  test("TC - 31: Unknown global flag", () => {
    const input = ["--something"];

    assert.throws(
      () => parseArgs(input),
      Error("UnknownOption: --something is not recognized."),
    );
  });

  test("TC - 32: Command after delimiter", () => {
    const input = ["generate", "--", "generate"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["generate"],
    });
  });

  test("TC - 33: Positional argument identical to command", () => {
    const input = ["generate", "generate"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "generate",
      flags: [],
      options: {},
      positionals: ["generate"],
    });
  });

  test("TC - 34: Unrecognized command", () => {
    const input = ["genrate", "--verbose"];

    const result = parseArgs(input);

    assert.deepEqual(result, {
      command: "genrate",
      flags: ["verbose"],
      options: {},
      positionals: [],
    });
  });
});
