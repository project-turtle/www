import { defineConfig } from "astro/config";

// Served from the custom domain in public/CNAME, so no `base` path is needed.
export default defineConfig({
  site: "https://turtleos.org",
  output: "static",
});
