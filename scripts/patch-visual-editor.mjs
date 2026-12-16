import { readFileSync, writeFileSync } from "node:fs";

const packageDir = new URL("../node_modules/@yext/visual-editor/", import.meta.url);
const { version } = JSON.parse(readFileSync(new URL("package.json", packageDir)));
if (version !== "0.0.58") {
  throw new Error(`Unexpected @yext/visual-editor version: ${version}`);
}

const bundle = new URL("dist/visual-editor.js", packageDir);
const source = readFileSync(bundle, "utf8");
const original = 'm && N();\n  }, [a, m]), Ye(() => {\n    L && Jn.logData("PUCK_INITIAL_HISTORY", L);';
const patched = 'm && N();\n  }, [a.layoutId, m]), Ye(() => {\n    L && Jn.logData("PUCK_INITIAL_HISTORY", L);';

if (source.includes(original)) {
  if (source.indexOf(original) !== source.lastIndexOf(original)) {
    throw new Error("Found multiple Visual Editor history initializations to patch");
  }
  writeFileSync(bundle, source.replace(original, patched));
} else if (!source.includes(patched)) {
  throw new Error("Could not find the Visual Editor history initialization to patch");
}
