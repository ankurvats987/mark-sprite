// Write about your components as an object with properties - path, width, height
// Example:
/* components: {
        AboutMe: {
            path: "./components/AboutMe.tsx",
            width: 870,
            height: 320
        }
    }   
*/

import { ComponentConfig } from "../src/services/config-loader.js";

export default {
  components: {
    Header: {
      path: "./components/Header.tsx",
      width: 560,
      height: 240,
    },
    Footer: {
      path: "./components/Footer.tsx",
      width: 560,
      height: 120,
    },
  },
} satisfies ComponentConfig;
