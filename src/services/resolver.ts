import { RegistryConfig } from "./config-loader.js";

// Build a registry of components along with their respective configs to feed into satori

export function resolveComponent(
  name: string,
  registry: Record<string, RegistryConfig>,
): RegistryConfig {
  if (name in registry) {
    return registry[name];
  }

  throw new Error(`ComponentNotFound: <${name} /> is not registered.`);
}
