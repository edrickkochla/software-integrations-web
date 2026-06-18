import { fileURLToPath } from "url";
import path from "path";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

const dir = path.dirname(fileURLToPath(import.meta.url));

// Reference the Tailwind config by absolute path: the dev server is launched
// from the monorepo root, so cwd-based config discovery would otherwise miss it.
export default {
  plugins: [tailwindcss(path.join(dir, "tailwind.config.js")), autoprefixer],
};
