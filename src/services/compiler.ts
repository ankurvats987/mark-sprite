import { parseComponents } from "./parser.js";

type Renderer = (name: string) => Promise<string>;

// Generates a mapping of component name and their respective SVGs

// Separation of concern: Abstract the function from reading the file itself.
// Because in future the source file could be a text from an input box as well.
export async function compileSource(source: string, render: Renderer) {
  const parsedComponents = parseComponents(source);

  // Remove duplicates (Deduplication)
  const componentsSet = new Set<string>(parsedComponents);

  // Mapping components to their respective SVG
  const renderedComponents = new Map<string, string>();

  // Concurrently rendering components
  const promises = Array.from(componentsSet, async (component) => {
    const svg = await render(component);
    renderedComponents.set(component, svg);
  });

  await Promise.all(promises);

  return renderedComponents;
}
