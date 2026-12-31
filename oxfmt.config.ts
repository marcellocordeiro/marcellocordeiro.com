import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["**/fixtures/**"],
  sortImports: true,
  sortTailwindcss: {
    functions: ["clsx", "cn", "cva", "tw"],
    stylesheet: "src/styles/global.css",
  },
});
