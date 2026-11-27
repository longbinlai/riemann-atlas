import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { snapshot, upstream } from "./reading.mjs";

export function leanSource() {
  if (process.env.ATLAS_LEAN_REPO) return resolve(process.env.ATLAS_LEAN_REPO);
  const parent = fileURLToPath(new URL("..", import.meta.url));
  const hasSnapshot = path => spawnSync("git", ["-C", path, "cat-file", "-e", snapshot + "^{commit}"], {stdio:"ignore"}).status === 0;
  if (hasSnapshot(parent)) return parent;
  const cache = fileURLToPath(new URL("./.work/lean-source.git", import.meta.url));
  if (!hasSnapshot(cache)) {
    mkdirSync(cache, {recursive:true});
    execFileSync("git", ["init", "--bare", "--quiet", cache]);
    execFileSync("git", ["-C", cache, "fetch", "--depth=1", upstream, snapshot], {stdio:"inherit"});
  }
  return cache;
}
