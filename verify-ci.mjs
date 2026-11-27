import { leanSource } from "./lean-source.mjs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { snapshot } from "./reading.mjs";
import { readCompiledUses } from "./compiled-evidence.mjs";

const atlas = dirname(fileURLToPath(import.meta.url)),
  repo = leanSource();
const upstream = "leanprover-community/riemann-hypothesis",
  runId = "45846230103",
  jobId = "140000508411",
  artifactId = "15130194169";
const api = (path) => ["api", "repos/" + upstream + "/" + path];
const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { cwd: repo, maxBuffer: 16 * 1024 * 1024, ...opts });
const json = (cmd, args) => JSON.parse(run(cmd, args, { encoding: "utf8" }));
const git = (...args) => run("git", args, { encoding: "utf8" }).trim();
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const assert = (ok, message) => {
  if (!ok) throw Error(message);
};
const job = json("gh", api("actions/jobs/" + jobId));
assert(
  job.head_sha === snapshot &&
    String(job.run_id) === runId &&
    job.conclusion === "success",
  "CI job identity mismatch",
);
for (const name of ["lake build", "Check the axioms of the five theorems"])
  assert(
    job.steps.some((s) => s.name === name && s.conclusion === "success"),
    "Missing successful CI step: " + name,
  );
const artifact = json("gh", api("actions/artifacts/" + artifactId));
assert(
  artifact.workflow_run.head_sha === snapshot &&
    String(artifact.workflow_run.id) === runId,
  "CI artifact identity mismatch",
);
const zip = join(atlas, ".work/exact-ci-pack.zip");
await mkdir(dirname(zip), { recursive: true });
let bytes;
try {
  bytes = await readFile(zip);
} catch {
  bytes = run("gh", api("actions/artifacts/" + artifactId + "/zip"));
  await writeFile(zip, bytes);
}
assert(
  artifact.digest === "sha256:" + hash(bytes),
  "CI artifact digest mismatch",
);
const manifest = gunzipSync(run("unzip", ["-p", zip, "modules.jsonl.gz"]));
const [header, ...modules] = manifest
  .toString()
  .trim()
  .split("\n")
  .map((s) => JSON.parse(s));
const tree = git("rev-parse", snapshot + ":src");
assert(header.source_tree === tree, "Different Lean source tree");
assert(
  header.lakefile_sha256 ===
    hash(run("git", ["show", snapshot + ":lakefile.toml"])) &&
    header.manifest_sha256 ===
      hash(run("git", ["show", snapshot + ":lake-manifest.json"])),
  "Different build dependencies",
);
assert(
  header.toolchain === git("show", snapshot + ":lean-toolchain"),
  "Different Lean toolchain",
);
assert(
  header.map_sha256 === hash(run("unzip", ["-p", zip, "outputs.jsonl"])),
  "Different Lake output map",
);
const paths = git("ls-tree", "-r", "--name-only", snapshot, "src")
  .split("\n")
  .filter((s) => s.endsWith(".lean"));
const names = modules.map((m) => m[0]).sort();
assert(
  names.length === header.modules &&
    JSON.stringify(names) ===
      JSON.stringify(
        paths.map((s) => s.slice(4, -5).replaceAll("/", ".")).sort(),
      ),
  "Incomplete module list",
);
const log = run(
  "gh",
  ["run", "view", runId, "-R", upstream, "--job", jobId, "--log"],
  { encoding: "utf8" },
);
const spec = JSON.parse(git("show", snapshot + ":comparator.json"));
const axioms = [...spec.permitted_axioms].sort();
for (const n of spec.theorem_names) {
  const expected = log.match(
    new RegExp("'" + n + "' depends on axioms: \\[([^\\]]+)\\]"),
  );
  assert(
    expected &&
      JSON.stringify(expected[1].split(", ").sort()) === JSON.stringify(axioms),
    "Axiom report mismatch for " + n,
  );
}
const receipt = {
  snapshot,
  tree,
  toolchain: header.toolchain,
  modules: names.length,
  axioms,
  exports: spec.theorem_names,
  artifactDigest: artifact.digest,
  run:
    "https://github.com/" +
    upstream +
    "/actions/runs/" +
    runId +
    "/job/" +
    jobId,
  artifact:
    "https://github.com/" +
    upstream +
    "/actions/runs/" +
    runId +
    "/artifacts/" +
    artifactId,
};
receipt.compiled = await readCompiledUses(
  modules.find((row) => row[0] === "New.Main"),
  run("git", ["show", snapshot + ":src/New/Main.lean"], { encoding: "utf8" }),
);
await writeFile(
  join(atlas, "lean-ci.json"),
  JSON.stringify(receipt, null, 2) + "\n",
);
console.log(
  receipt.compiled.uses.length +
    " named references matched to both the Lean compiler index and the source ranges in New.Main.",
);
console.log(
  "Verified CI artifact digest, source tree, pinned dependencies, " +
    receipt.modules +
    " compiled-module records and the axiom reports for " +
    receipt.exports.length +
    " exports.",
);
