// Test-only module hooks: resolve the "@/..." alias used by the app (as Vite
// does) and replace the build-time constant import.meta.env.VITE_SITE_URL.
import { register } from "node:module";

register(new URL("./alias-hooks.mjs", import.meta.url));
