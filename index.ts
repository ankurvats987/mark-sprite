import { dispatch } from "./src/cli/dispatcher.js";
import { parseArgs } from "./src/cli/parser.js";

async function main() {
  try {
    const args = process.argv.slice(2);
    const parsedResult = parseArgs(args);

    const output = await dispatch(parsedResult);

    console.log(output);
  } catch (error) {
    console.error("Failed to generate profile README.md", error);

    process.exitCode = 1;
  }
}

main();
