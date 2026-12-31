import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import { respoCssPlugin } from './.calcit/modules/respo.calcit/vite-plugin-respo-css.mjs';

const require = createRequire(import.meta.url);
const requireFromJsedn = createRequire(require.resolve('jsedn'));

export default defineConfig({
  base: process.env.VITE_BASE_URL ?? './',
  plugins: [respoCssPlugin()],
  resolve: {
    // jsedn's old Component resolver uses "type" as an alias for this
    // dependency. Resolve that branch to the real installed module.
    alias: [{ find: /^type$/, replacement: requireFromJsedn.resolve('type-component') }],
  },
});
