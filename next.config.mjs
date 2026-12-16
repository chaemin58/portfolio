import { createRequire } from "node:module";
import { dirname } from "node:path";

// Some managed Windows machines only allow the WebAssembly SWC build.
// Point Next's fallback loader to the matching installed package.
if (process.platform === "win32") {
  const require = createRequire(import.meta.url);
  process.env.NEXT_TEST_WASM_DIR ??= dirname(require.resolve("@next/swc-wasm-nodejs"));
}

/** @type {import("next").NextConfig} */
const config = {
  devIndicators: false,
  images: { qualities: [75, 88] },
};

export default config;
