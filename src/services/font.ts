import { readFileSync } from "node:fs";
import { Font } from "satori";
import { config } from "./config.js";

const font = readFileSync(`./${config.assetsDir}/font.ttf`);

export const robotoOption: Font = {
  name: "Roboto",
  data: font,
  weight: 400,
  style: "normal",
};
