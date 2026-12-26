import { error } from "node:console";
import { Hero } from "../pages/Hero.js";
import { SelectedWork } from "../pages/SelectedWork.js";
import { Languages } from "../pages/Languages.js";
import { Footer } from "../pages/Footer.js";
import { Profile } from "../pages/Profile.js";

// Build a registry of components along with their respective configs to feed into satori

type ComponentConfig = {
  element: React.JSX.Element;
  width: number;
  height: number;
};

const registry: Record<string, ComponentConfig> = {
  Hero: {
    element: Hero,
    width: 826,
    height: 740,
  },
  SelectedWork: {
    element: SelectedWork,
    width: 430,
    height: 740,
  },
  Languages: {
    element: Languages,
    width: 1272,
    height: 280,
  },
  Footer: {
    element: Footer,
    width: 1272,
    height: 96,
  },
  Profile: {
    element: Profile,
    width: 1312,
    height: 1188,
  },
};

export function resolveComponent(name: string): ComponentConfig {
  if (name in registry) {
    return registry[name];
  }

  throw new Error(`ComponentNotFound: <${name} /> is not registered.`);
}
