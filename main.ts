import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One line of Python that flattens arbitrarily nested lists, written to entry.txt.
// The trick: a lambda that applies itself (f(f, ...)) so recursion works with no
// named function and no `def` — a self-applying recursive lambda inside a
// comprehension. Strings are left whole (only `list` is recursed into).
const LINE =
  "print((lambda f:f(f,[[1,[2,[3,4]]],5,[6,[7]]]))(lambda r,x:[y for i in x for y in(r(r,i)if isinstance(i,list)else[i])]))";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const env = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = env
  ? env.startsWith("/")
    ? env
    : resolve(ROOT, env)
  : join(ROOT, "out");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
