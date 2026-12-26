import { componentParseRg } from "./config.js";

// Find all the components inside source md file using regex

export const parseComponents = (sourcemd: string): string[] => {
  return [...sourcemd.matchAll(componentParseRg)].map((match) => match[1]);
};
