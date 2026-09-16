import { defineConfig } from "vitest/config";

/**
 * Vite refuses to parse a `.tsx` file while `tsconfig.json` sets `jsx: "preserve"`, and
 * that setting is Next's — it is not ours to change. Stating the runtime here is what
 * lets a test render a component; without it every `.tsx` under test fails to transform.
 */
export default defineConfig({
    oxc: { jsx: { runtime: "automatic" } },
});
