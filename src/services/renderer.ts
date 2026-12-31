import satori from "satori";
import { RegistryConfig } from "./config-loader.js";
import { robotoOption } from "./font.js";
import { resolveComponent } from "./resolver.js";

// Generate SVG of a component

export async function renderComponent(
  name: string,
  registry: Record<string, RegistryConfig>,
): Promise<string> {
  const configs = resolveComponent(name, registry);

  const svgMarkup = await satori(configs.element, {
    width: configs.width,
    height: configs.height,
    fonts: [robotoOption],
  });

  return svgMarkup;
}
