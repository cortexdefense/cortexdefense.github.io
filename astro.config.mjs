import { defineConfig } from "astro/config";

export default defineConfig({
  // The public URL of the site. The custom domain itself is set in the
  // repository's Settings → Pages.
  site: "https://cortexdefense.ro",
  build: {
    // One self-contained HTML file per page; the CSS is small.
    inlineStylesheets: "always",
  },
});
