import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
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

export async function getRegistry(rootDir: string) {
  const configPath = resolve(rootDir, "marksprite.config.ts");
  const configURL = pathToFileURL(configPath);
  const importedConfig = await import(configURL.href);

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
    const componentURL = new URL(path, configURL);

    return componentURL;
  }

  function isObject(value: unknown): value is Record<string, unknown> {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function validateConfigModule() {
    if (!isObject(importedConfig)) {
      throw new Error("Invalid configuration module.");
    }

    if (!("default" in importedConfig)) {
      throw new Error("Default export is missing.");
    }

    if (!isObject(importedConfig.default)) {
      throw new Error("Default export must be an object.");
    }

    if (!("components" in importedConfig.default)) {
      throw new Error("Components property is missing.");
    }

    if (!isObject(importedConfig.default.components)) {
      throw new Error("Components must be an object.");
    }
  }

  validateConfigModule();

  const config: ComponentConfig["components"] =
    importedConfig.default.components;

  const registry: Record<string, RegistryConfig> = {};

  const registrationPromise = Object.entries(config).map(
    async ([name, component]) => {
      if (!isObject(component))
        throw new Error(`InvalidComponent: '${name}' must be an object.`);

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

  return registry;
}
