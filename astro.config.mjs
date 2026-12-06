import { defineConfig } from "astro/config";

export default defineConfig({
  // Set this once the domain exists, e.g. "https://cortexdefense.ro"
  // site: "https://example.com",
  build: {
    // One self-contained HTML file per page; the CSS is small.
    inlineStylesheets: "always",
  },
});
