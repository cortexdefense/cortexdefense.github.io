import { defineConfig } from "astro/config";

export default defineConfig({
  // The public URL of the site. Change this when a custom domain is set up,
  // e.g. "https://cortexdefense.ro".
  site: "https://cortexdefense.github.io",
  build: {
    // One self-contained HTML file per page; the CSS is small.
    inlineStylesheets: "always",
  },
});
