import { leanSource } from "./lean-source.mjs";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readCompiledUses } from "./compiled-evidence.mjs";
import { snapshot } from "./reading.mjs";

const repo = leanSource();
const atRevision = (path) =>
  execFileSync("git", ["show", snapshot + ":" + path], {
    cwd: repo,
    encoding: "utf8",
  });
const receipt = JSON.parse(
  await readFile(new URL("./lean-ci.json", import.meta.url), "utf8"),
);
if (
  receipt.snapshot !== snapshot ||
  atRevision("lean-toolchain").trim() !== receipt.toolchain
)
  throw Error("Lean verification receipt is for a different build");
const compiled = await readCompiledUses(
  [receipt.compiled.module, null, null, receipt.compiled.digest],
  atRevision("src/New/Main.lean"),
);
if (JSON.stringify(compiled) !== JSON.stringify(receipt.compiled))
  throw Error("Unexpected compiled reference index");

// Both files use single-name proposition aliases. Fail if upstream changes the syntax.
function theoremTypes(source) {
  return new Map(
    [...source.matchAll(/^theorem (\w+) : (\w+) :=/gm)].map(
      ([, name, type]) => [name, type],
    ),
  );
}
const challenge = theoremTypes(atRevision("Challenge.lean"));
const actual = theoremTypes(atRevision("src/Main.lean"));
const spec = JSON.parse(atRevision("comparator.json"));
if (actual.size !== spec.theorem_names.length || challenge.size !== actual.size)
  throw Error("Different number of challenge and exported statements");
for (const name of spec.theorem_names) {
  if (!actual.has(name) || challenge.get(name) !== actual.get(name))
    throw Error("Challenge type mismatch for " + name);
  console.log(name + " : " + actual.get(name));
}
console.log(
  compiled.uses.length +
    " references resolved in the Lean compiler index; " +
    actual.size +
    " exported proposition names match Challenge.lean.",
);
