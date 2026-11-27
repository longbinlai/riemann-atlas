import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

// Line anchors refer to the dependency revisions in the pinned Lake manifest.
export const reflectionLemmas = {
  "Complex.Gammaℝ_eq_zero_iff": [
    76,
    "实 Γ 因子的零点",
    "Zeros of the real gamma factor",
  ],
  completedRiemannZeta_one_sub: [
    106,
    "完备 ζ 函数的函数方程",
    "Functional equation for completed zeta",
  ],
  riemannZeta_def_of_ne_zero: [
    154,
    "用完备 ζ 函数表示 ζ",
    "Express zeta using completed zeta",
  ],
  riemannZeta_zero: [151, "ζ 在 0 的取值", "Value of zeta at zero"],
  "TauCeti.zeroFreeRightOf_iff": [
    77,
    "右半平面无零点的判别",
    "Right half-plane zero-free criterion",
  ],
  "DirichletCharacter.meromorphicOrderAt_LFunction_pos_iff": [
    191,
    "L 函数零点与亚纯阶",
    "L-function zeros and meromorphic order",
  ],
  "DirichletCharacter.zeroFreeRightOf_one_half_LFunction_iff_re_eq_one_half": [
    158,
    "由右半平面反射到临界线",
    "Reflect from the right half-plane to the critical line",
  ],
};

export async function readCompiledUses(moduleRecord, source) {
  const archive = await readFile(
    new URL("./evidence/New.Main.ltar", import.meta.url),
  );
  const digest = createHash("sha256").update(archive).digest("hex");
  if (moduleRecord[0] !== "New.Main" || moduleRecord[3] !== digest)
    throw Error("Lean module artifact mismatch");
  const marker = Buffer.from("Main.ilean\0");
  const offset = archive.indexOf(marker);
  const header = offset + marker.length;
  if (offset < 0 || archive[header] !== 0)
    throw Error("Missing compiled reference index");
  const size = Number(archive.readBigUInt64LE(header + 1));
  const frame = archive.subarray(header + 9, header + 9 + size);
  if (frame.length !== size) throw Error("Truncated reference index");
  const index = JSON.parse(execFileSync("zstd", ["-dc"], { input: frame }));
  if (index.module !== moduleRecord[0])
    throw Error("Unexpected indexed module");
  const lines = source.split("\n"),
    uses = [];
  for (let i = 0; i < index.references.length; i += 2) {
    const [, module, name] = index.references[i];
    if (!Object.hasOwn(reflectionLemmas, name)) continue;
    for (const [start, column, stop, end, caller] of index.references[i + 1]
      .usages) {
      const spelling = lines[start].slice(column, end);
      if (
        start !== stop ||
        !index.decls[caller] ||
        !(name === spelling || name.endsWith("." + spelling))
      )
        throw Error("Source and compiler index disagree on " + name);
      uses.push({ name, module, caller, line: start + 1, column: column + 1 });
    }
  }
  if (
    new Set(uses.map((use) => use.name)).size !==
    Object.keys(reflectionLemmas).length
  )
    throw Error("Missing compiled reflection references");
  return { module: index.module, digest, uses };
}
