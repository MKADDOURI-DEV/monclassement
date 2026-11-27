import { statSync } from "node:fs";
import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));
const isFile = (path) => {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
};

/** Vite-like resolution: "@/x" alias and extensionless / directory imports. */
export async function resolve(specifier, context, next) {
  let base = null;
  if (specifier.startsWith("@/")) base = SRC + specifier.slice(2);
  else if (specifier.startsWith(".") && context.parentURL?.startsWith("file:")) base = resolvePath(dirname(fileURLToPath(context.parentURL)), specifier);
  if (base) {
    for (const candidate of [base, `${base}.js`, `${base}.jsx`, `${base}/index.js`]) {
      if (isFile(candidate)) return next(pathToFileURL(candidate).href, context);
    }
  }
  return next(specifier, context);
}

/** Replaces the build-time constant the way vite.config.js `define` does. */
export async function load(url, context, next) {
  const result = await next(url, context);
  if (url.startsWith(pathToFileURL(SRC).href) && result.source) {
    const source = String(result.source).replaceAll("import.meta.env.VITE_SITE_URL", JSON.stringify("https://site.test"));
    return { ...result, source };
  }
  return result;
}
