import { componentParseRg, getAssetPath } from "./config.js";

// Transform a source markdown to usuable markdown for a github profile

export function transformMarkdown(
  source: string,
  renderedComponents: Map<string, string>,
): string {
  return source.replace(componentParseRg, (match, component) => {
    if (!renderedComponents.has(component))
      throw Error(
        `MissingRenderedComponent: No rendered SVG found for <${component} />.`,
      );

    return `![${component}](${getAssetPath(component)})`;
  });
}
