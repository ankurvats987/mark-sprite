import React from "react";

type Component = {
  path: string;
  width: number;
  height: number;
};

export type ComponentConfig = {
  components: Record<string, Component>;
};

export type RegistryConfig = {
  element: React.JSX.Element;
  width: number;
  height: number;
};

const base = "../../playground";

const configURL = new URL(`${base}/marksprite.config.ts`, import.meta.url);
const importedConfig = await import(configURL.href);

if (!("default" in importedConfig)) {
  throw new Error("InvalidConfigFile: Default module is missing.");
}

if (!("components" in importedConfig.default)) {
  throw new Error(
    "InvalidConfigFile: Components are missing from default module.",
  );
}

const config: ComponentConfig["components"] = importedConfig.default.components;

const registry: Record<string, RegistryConfig> = {};

function checkProps(
  componentName: string,
  path: unknown,
  width: unknown,
  height: unknown,
) {
  if (typeof path !== "string" || path.trim().length === 0)
    throw new Error(
      `InvalidComponentPath: ${componentName} requires a valid path.`,
    );

  if (
    typeof width !== "number" ||
    typeof height !== "number" ||
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new Error(
      "InvalidDimension: Width and Height should be an integer greater than 0.",
    );
  }

  // Construct the URL of the component described in config file
  const componentURL = new URL(`${base}/${path}`, import.meta.url);

  return componentURL;
}

const registrationPromise = Object.entries(config).map(
  async ([name, component]) => {
    const { path: componentPath, width, height } = component;

    // Validate the url, width and heigth and retrieve component URL
    const componentURL = checkProps(name, componentPath, width, height);

    // Importe module and extracting react component from it
    const resolvedComponentPath = componentURL.href;
    const importedModule = await import(resolvedComponentPath);
    let module = importedModule.default ?? importedModule[name];

    if (typeof module === "function") module = React.createElement(module);

    if (!React.isValidElement(module))
      throw new Error(
        `InvalidReactComponent: ${resolvedComponentPath} should be a valid react component`,
      );

    const registryComponent: RegistryConfig = {
      element: module,
      width,
      height,
    };

    registry[name] = registryComponent;
  },
);

await Promise.all(registrationPromise);

console.log(registry);
