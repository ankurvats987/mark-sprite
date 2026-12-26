import satori from "satori";
import { robotoOption } from "./font.js";
import { resolveComponent } from "./registry.js";

// Generate SVG of a component

export async function renderComponent(name: string): Promise<string> {
  const configs = resolveComponent(name);

  const svgMarkup = await satori(configs.element, {
    width: configs.width,
    height: configs.height,
    fonts: [robotoOption],
  });

  return svgMarkup;
}
