import { leanSource } from "./lean-source.mjs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import neug from "@neug-ai/neug";
import { steps, exportsLean, snapshot, noteUrl, upstream } from "./reading.mjs";
import { additional, primary, supplements } from "./sources.mjs";
import { proofs } from "./proof-details.mjs";
import { explicitInputs, paperRoles, namedInputs, statementRoles } from "./result-links.mjs";
import { addFormalEvidence } from "./lean-evidence.mjs";
import { reflectionLemmas, readCompiledUses } from "./compiled-evidence.mjs";
import { transitions } from "./route-transitions.mjs";
import { declarationReadings } from "./declaration-readings.mjs";
import { stepReadings, noteReadings } from "./route-readings.mjs";
import { addContextReadings } from "./context-readings.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const repo = leanSource();
const work = join(here, ".work");
const dist = join(here, "dist");
const git = (...args) => execFileSync("git", ["-C", repo, ...args], {
  encoding: "utf8", maxBuffer: 32 * 1024 * 1024
});
const readSnapshot = path => git("show", snapshot + ":" + path);
const blob = (path, line) => `${upstream}/blob/${snapshot}/${path}${line ? "#L" + line : ""}`;
const collapse = value => value.replace(/\s+/g, " ").trim();
const doi = JSON.parse(await readFile(join(here, "doi.json"), "utf8"));
const doiUrl = key => doi[key] ? "https://doi.org/" + doi[key] : "";
const verification = JSON.parse(await readFile(join(here,"lean-ci.json"),"utf8"));
if (verification.snapshot !== snapshot || verification.tree !== git("rev-parse",snapshot+":src").trim() ||
    verification.toolchain !== readSnapshot("lean-toolchain").trim()) throw Error("Stale CI verification receipt");

await mkdir(work, { recursive: true });
const publicNote = join(work, "robin-zhang-v2.pdf");
const noteDigest = "81b11a64cb4d1085a1ad91231febde6b0cceb290492db79228ae685335842a22";
const digest = data => createHash("sha256").update(data).digest("hex");
const noteOverride = process.env.ATLAS_NOTE_PDF;
try {
  await readFile(noteOverride || publicNote);
} catch (error) {
  if (noteOverride || error.code !== "ENOENT") throw error;
  const response = await fetch(noteUrl);
  if (!response.ok) throw new Error(`Note download: ${response.status}`);
  await writeFile(publicNote, Buffer.from(await response.arrayBuffer()));
}
const noteHash = digest(await readFile(noteOverride || publicNote));
if (![noteDigest, "3bd82fa3d242fe473cb371cbab0a8d211cb7dd05f72ba2db1b4c4ef8f27478a3"].includes(noteHash)) {
  throw new Error("Note differs from the two reviewed v2 snapshots");
}
const note = execFileSync("pdftotext", ["-layout", noteOverride || publicNote, "-"], { encoding: "utf8" });
const refsStart = note.search(/^\s*References\s*\n\[AB95\]/m);
if (refsStart < 0) throw new Error("Bibliography heading is missing");
const bibliography = note.slice(refsStart).split("\n")
  .filter(line => !/ROBIN ZHANG|A PRELIMINARY NOTE ON ALP|Institut des Hautes|Email address/.test(line) && line.trim())
  .join("\n");
const unbreak = value => collapse(value.replace(/([\p{L}])[-–]\n +(?=[\p{Ll}])/gu, "$1"));
const entries = [...bibliography.matchAll(/^\s*\[([A-Za-z0-9]+)\]\s+([\s\S]*?)(?=^\s*\[[A-Za-z0-9]+\]\s|$(?![\s\S]))/gm)];
const refs = new Map(entries.map(entry => {
  const [, id, raw] = entry;
  const title = unbreak(raw);
  const literal = raw.match(/https?:\s*\/\/[^,\s]+(?:\s*\n\s*[\w/-]+[./][\w./%-]*)*/i)?.[0]
    ?.replace(/\s/g, "").replace(/[.,;]+$/, "");
  return [id, { id, title, url: primary[id] || doiUrl(id) || literal || "", kind: "note-reference", supplements: supplements[id] }];
}));
for (const ref of additional) refs.set(ref.id, { ...ref, kind: "record" });
if (entries.length < 95 || !refs.has("Zha95")) throw new Error("Bibliography extraction is incomplete");

function leanImports(text) {
  let depth = 0;
  let started = false;
  const imports = [];
  for (const line of text.split("\n")) {
    let code = "";
    for (let i = 0; i < line.length; i++) {
      const next = line.slice(i, i + 2);
      if (next === "/-") { depth++; i++; }
      else if (next === "-/" && depth) { depth--; i++; }
      else if (!depth && next === "--") break;
      else if (!depth) code += line[i];
    }
    const trimmed = code.trim();
    if (!trimmed || trimmed === "module" || trimmed === "prelude") continue;
    const match = trimmed.match(/^(?:(?:public|meta|private)\s+)*import\s+([\w.]+)$/);
    if (!match) {
      if (started || !depth) break;
      continue;
    }
    imports.push(match[1].replaceAll(".", "/"));
    started = true;
  }
  return [...new Set(imports)];
}

const nodes = new Map();
const links = new Map();
const put = (id, kind, data) => nodes.set(id, { ...data, id, kind });
const edge = (from, to, relation, detail = "") => {
  if (!nodes.has(from) || !nodes.has(to)) throw new Error(`Missing graph endpoint: ${from} → ${to}`);
  const key = JSON.stringify([from, to, relation]);
  const existing = links.get(key);
  if (existing && detail) {
    if (!existing.details.includes(detail)) existing.details.push(detail);
    return;
  }
  links.set(key, { from, to, relation, details: detail ? [detail] : [] });
};

const contents = readSnapshot("CONTENTS.md");
const descriptions = new Map([...contents.matchAll(/^- `([\w/]+)` \(\d+\): (.+)$/gm)].map(match => [match[1], match[2]]));
const paths = git("ls-tree", "-r", "--name-only", snapshot, "src").trim().split("\n").filter(path => path.endsWith(".lean"));
const sources = new Map();
const manifest = JSON.parse(readSnapshot("lake-manifest.json"));
const packages = new Map(manifest.packages.map(p=>[p.name.toLowerCase(),p.url+"/tree/"+p.rev]));
for (const path of paths) {
  const name = path.slice(4, -5);
  const source = readSnapshot(path);
  sources.set(name, source);
  put("lean:" + name, "lean", { name, title: descriptions.get(name) || name, url: blob(path) });
}
for (const [name, source] of sources) {
  for (const target of leanImports(source)) {
    const id = "lean:" + target;
    if (!nodes.has(id)) {
      const prefix=target.split("/")[0].toLowerCase();
      const repo=prefix==="std"?"https://github.com/leanprover/lean4/tree/"+readSnapshot("lean-toolchain").trim().split(":")[1]:packages.get(prefix);
      put(id, "external", { name: target, title: target, repo });
    }
    edge("lean:" + name, id, "imports");
  }
}
function anchor(name, declaration) {
  const source = sources.get(name);
  if (!source) throw new Error("Missing Lean module " + name);
  const lines = source.split("\n");
  const line = declaration ? lines.findIndex(line => line.match(
    /^(?:(?:private|protected|noncomputable)\s+)*(?:theorem|lemma|def|abbrev)\s+([\w.]+)/
  )?.[1] === declaration) + 1 : 0;
  if (declaration && !line) throw new Error(`Missing declaration ${declaration} in ${name}`);
  return { name, declaration, url: blob(`src/${name}.lean`, line) };
}

const body = note.slice(0, refsStart);
const pdfPages = note.split("\f");
const boundaries = [...body.matchAll(/^(\d\.\d)\.\s+\p{Lu}/gmu)];
const sections = new Map(boundaries.map((match, i) => [
  match[1], {
    start: match.index,
    end: boundaries[i + 1]?.index ?? body.length,
    page: body.slice(0, match.index).split("\f").length
  }
]));
const noteCitation = /\[([A-Za-z][A-Za-z0-9]*\d\d[a-z]?)(?:,\s*([^\]]+))?\]/g;
const numbered = [
  ["1.1", "Conjecture 1.1"], ["1.2", "Proposition 1.2"], ["2.1", "Proposition 2.1"], ["2.2", "Lemma 2.2"],
  ["2.3", "Proposition 2.3"], ["3.2", "Proposition 3.1"], ["4.2", "Theorem 4.1"], ["4.4", "Lemma 4.2"],
  ["4.4", "Proposition 4.3"], ["5.1", "Lemma 5.1"], ["5.3", "Proposition 5.3"], ["5.5", "Lemma 5.5"],
  ["6.1", "Lemma 6.1"], ["6.2", "Proposition 6.3"]
];
for (const { id, kind, ...ref } of refs.values()) put("ref:" + id, "reference", { ...ref, tag: id, category: kind });
const byId = new Map(steps.map(item => [item.id, item]));
const ordered = new Set();
function visit(id, active = new Set()) {
  if (ordered.has(id)) return;
  if (active.has(id) || !byId.has(id)) throw new Error("Invalid proof dependency " + id);
  active.add(id);
  for (const prerequisite of byId.get(id).requires) visit(prerequisite, active);
  active.delete(id);
  ordered.add(id);
}
for (const item of steps) visit(item.id);
for (const [i, id] of [...ordered].entries()) {
  const item = byId.get(id);
  const section = sections.get(item.section);
  if (!section) throw new Error("Missing note section " + item.section);
  const source = body.slice(section.start, section.end);
  const start = item.pages[0];
  const noteStatements = numbered.filter(([key]) => key === item.section).map(([, label]) => {
    const heading = new RegExp(`^${label.replace(".", "\\.")}(?:\\. | \\()`, "m");
    const page = pdfPages.findIndex((text, index) => index + 1 >= start && index + 1 <= item.pages[1] && heading.test(text)) + 1;
    if (!page) throw new Error("Missing statement heading " + label);
    return { label, page, url: noteUrl + "#page=" + page };
  });
  put(item.id, "step", {
    ...item, order: i + 1, anchor: noteUrl + "#page=" + start, noteStatements, proof: proofs[item.id],
    lean: item.lean.map(([name, declaration]) => anchor(name, declaration))
  });
  edge(item.id, "ref:zhang-note", "note");
  for (const statement of noteStatements) {
    const number = statement.label.split(" ")[1];
    const id = "note:" + number;
    put(id, "result", { ...statement, title: statement.label, work: "ref:zhang-note" });
    edge(item.id, id, "discusses", "p. " + statement.page);
    for (const text of statementRoles[number] || []) edge(item.id, id, "discusses", text);
    edge(id, "ref:zhang-note", "published-in", "p. " + statement.page);
  }
  for (const [name] of item.lean) edge(item.id, "lean:" + name, "maps-to");
  for (const bracket of source.matchAll(/\[([^\[\]]{1,150})\]/g)) {
    for (const match of bracket[1].matchAll(/\b([A-Za-z][A-Za-z0-9]*\d\d[a-z]?)\b/g)) {
      const id = match[1];
      if (!refs.has(id)) continue;
      const rawLocation = match.index === 0 && bracket[1].startsWith(id + ",")
        ? collapse(bracket[1].slice(id.length + 1)).replace(/[,;]\s*[A-Za-z]+\d\d.*$/, "") : "";
      const location = refs.has(rawLocation) ? "" : rawLocation;
      const page = section.page + source.slice(0, bracket.index).split("\f").length - 1;
      edge(item.id, "ref:" + id, "cites", `p. ${page}${location ? " · " + location : ""}`);
      for (const [label] of location.matchAll(/(?:Theorem|Proposition|Lemma|Corollary) \d+(?:\.\d+)*(?:\(\d+\))?/g)) {
        const key = "result:" + id + ":" + label.replace(" ", "-");
        const role = paperRoles[id + ":" + label] || paperRoles[id];
        const url = refs.get(id).url + (key === "result:Lab11:Corollary-5.3" ? "#page=43" : "");
        put(key, "result", { title: label, work: "ref:" + id, tag: id, url, role });
        edge(item.id, key, "cites-result", `p. ${page} · ${location}`);
        edge(key, "ref:" + id, "published-in", label);
      }
    }
  }
}
for (const item of steps) for (const dependency of item.requires) edge(dependency, item.id, "feeds");
for (const item of namedInputs) {
  const key = "method:" + item.id;
  put(key, "method", { title: item.title, role: item.role });
  for (const [step, page, explanation] of item.mentions) {
    for (const paper of item.papers) {
      const citation = links.get(JSON.stringify([step, "ref:" + paper, "cites"]));
      if (!citation?.details.some(d => d.split(" · ")[0] === "p. " + page)) throw new Error("Missing source for " + key);
      edge(key, "ref:" + paper, "documented-in");
    }
    edge(step, key, "named-input", "p. " + page);
    for (const text of explanation || []) edge(step, key, "named-input", text);
  }
}
const exportsWithAnchors = exportsLean.map(([name, title]) => ({ ...anchor("Main", name), title }));
for (const item of exportsWithAnchors) {
  const key = "decl:" + item.declaration;
  put(key, "declaration", item);
  edge(item.declaration === "LFunction_ne_zero_of_half_lt_re" ? "one-sided" : "reflection", key, "formal-statement");
  edge(key, "lean:Main", "declared-in");
}
addFormalEvidence({put,edge,anchor,sources,nodes,exportsWithAnchors,blob});
const compiled = await readCompiledUses(["New.Main", null, null, verification.compiled.digest], sources.get("New/Main"));
if (JSON.stringify(compiled) !== JSON.stringify(verification.compiled)) throw Error("Stale Lean reference index receipt");
for (const {name, module, caller, line} of compiled.uses) {
  const [definitionLine, zh, en] = reflectionLemmas[name];
  const dep = manifest.packages.find(p => p.name.toLowerCase() === module.split(".")[0].toLowerCase());
  const file = module.replaceAll(".", "/");
  const fileUrl = dep.url + "/blob/" + dep.rev + "/" + file + ".lean";
  if (!nodes.has("lean:"+file)) put("lean:"+file, "external", { name:file, title:module, url:fileUrl });
  put("decl:"+name, "declaration", { declaration:name, title:{zh,en}, name:file, url:fileUrl+"#L"+definitionLine });
  edge("decl:"+name,"lean:"+file,"declared-in");
  edge("decl:"+name,"decl:"+caller,"compiler-reference",blob("src/New/Main.lean",line));
}
for (const [input, conclusion, page, zh, en, ...additionalPages] of explicitInputs) {
  const label = nodes.get("note:" + input).title;
  if (!pdfPages[page - 1].includes(label)) throw new Error("Missing proof citation " + label);
  edge("note:" + input, "note:" + conclusion, "used-in", "p. " + page);
  links.get(JSON.stringify(["note:" + input, "note:" + conclusion, "used-in"])).details.push(zh, en);
  for (const extra of additionalPages) {
    const target = nodes.get("note:" + conclusion).title;
    if (!pdfPages[extra - 1].includes(target)) throw new Error("Missing proof passage " + target);
    edge("note:" + input, "note:" + conclusion, "used-in", "p. " + extra);
  }
}

const repoReferences = readSnapshot("REFERENCES.md");
for (const [i, line] of repoReferences.split("\n").entries()) {
  const row = line.match(/^\| (.+?) \| (.+?) \| (.+?) \|$/);
  if (!row || !row[3].includes("`")) continue;
  const [, title, state, files] = row;
  const id = "repo-" + (i + 1);
  put("ref:" + id, "reference", { tag: id, title, state, category: "lean-reference", url: doiUrl(id), recordUrl: blob("REFERENCES.md", i + 1) });
  for (const match of files.matchAll(/`([\w/]+)`/g)) {
    const module = "lean:" + match[1];
    if (nodes.has(module)) edge(module, "ref:" + id, "attributed");
  }
}
for (const [i, line] of repoReferences.split("\n").entries()) {
  const match = line.match(/^- `([\w/]+)`(\*)?$/);
  if (match && nodes.has("lean:" + match[1])) {
    const module = nodes.get("lean:" + match[1]);
    module.unreviewed = { locators: Boolean(match[2]), url: blob("REFERENCES.md", i + 1) };
  }
}
const authorNote = body.slice(0, boundaries[0].index);
const authorRefs = [...new Set([...authorNote.matchAll(noteCitation)].map(match => match[1]))].filter(id => refs.has(id));

addContextReadings({nodes,links,sources,readSnapshot});
for (const node of nodes.values()) {
  if (node.kind === "step") node.explainer = stepReadings[node.id];
  if (node.kind === "declaration") node.explainer = declarationReadings[node.declaration];
  if (node.kind === "method" || node.kind === "result") node.explainer = noteReadings[node.id] || node.role;
  if (!Array.isArray(node.explainer) || node.explainer.length !== 2 || !node.explainer.every(s=>typeof s==="string" && s.trim()))
    throw Error("Missing bilingual explanation for " + node.id);
}
const guideEdges = [...links.values()].filter(e=>e.relation==="feeds");
if (guideEdges.length !== Object.keys(transitions).length) throw Error("Review proof-route transitions");
for (const e of guideEdges) {
  const handoff = transitions[e.from+"/"+e.to];
  if (!handoff) throw Error("Missing transition from "+e.from+" to "+e.to);
  e.details.push(...handoff);
}

const databasePath = process.env.ATLAS_GRAPH_DB ? resolve(process.env.ATLAS_GRAPH_DB) : "";
if (databasePath) {
  // An explicit new directory keeps an existing database safe on rebuild.
  await mkdir(databasePath);
}
const database = new neug.Database({ databasePath, mode: "w" });
const connection = database.connect();
function run(query, parameters = {}) {
  const result = connection.execute(query, "", parameters);
  try { return [...result]; } finally { result.close(); }
}
let exportedNodes, exportedEdges;
try {
  run("CREATE NODE TABLE Entry(id STRING, kind STRING, payload VARCHAR(16384), PRIMARY KEY(id))");
  run("CREATE REL TABLE Link(FROM Entry TO Entry, relation STRING, details VARCHAR(16384))");
  connection.beginTransaction();
  for (const node of nodes.values()) {
    run("CREATE (:Entry {id: $id, kind: $kind, payload: $payload})",
      { id: node.id, kind: node.kind, payload: JSON.stringify(node) });
  }
  for (const link of links.values()) {
    run("MATCH (a:Entry {id: $from}), (b:Entry {id: $to}) CREATE (a)-[:Link {relation: $relation, details: $details}]->(b)",
      { ...link, details: JSON.stringify(link.details) });
  }
  connection.commit();
  exportedNodes = run("MATCH (n:Entry) RETURN n.payload ORDER BY n.id").map(([payload]) => JSON.parse(payload));
  exportedEdges = run("MATCH (a:Entry)-[r:Link]->(b:Entry) RETURN a.id, b.id, r.relation, r.details ORDER BY a.id, b.id, r.relation")
    .map(([from, to, relation, details]) => ({ from, to, relation, details: JSON.parse(details) }));
} finally {
  connection.close();
  database.close();
}
if (exportedNodes.length !== nodes.size || exportedEdges.length !== links.size ||
    exportedNodes.some(node => JSON.stringify(node) !== JSON.stringify(nodes.get(node.id))) ||
    exportedEdges.some(link => JSON.stringify(link) !== JSON.stringify(links.get(JSON.stringify([link.from, link.to, link.relation]))))) {
  throw new Error("Graph round-trip mismatch");
}

const logo = join(work, "neug-logo.png");
try {
  await readFile(logo);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  const response = await fetch("https://raw.githubusercontent.com/alibaba/neug/main/img/neug-logo-dark.png");
  if (!response.ok) throw new Error(`Logo download: ${response.status}`);
  await writeFile(logo, Buffer.from(await response.arrayBuffer()));
}
if (digest(await readFile(logo)) !== "1faedb139134a581af3204ce0aa6ee96f20d352b1dacc76d05180af27ffe5973") {
  throw new Error("NeuG logo checksum changed");
}
await mkdir(dist, { recursive: true });
for (const file of await readdir(join(here, "web"))) await cp(join(here, "web", file), join(dist, file));
await cp(logo, join(dist, "neug-logo.png"));
const payload = {
  snapshot, upstream, noteUrl, noteHash, engine: neug.version, verification,
  nodes: exportedNodes, edges: exportedEdges, authorRefs,
  theorems: exportsWithAnchors,
  sources: { guide: blob("GUIDE.md"), references: blob("REFERENCES.md"), statements: blob("src/Statements.lean"), index: blob("INDEX.md") }
};
await writeFile(join(dist, "graph.json"), JSON.stringify(payload));
console.log(`NeuG ${neug.version} · ${steps.length} steps · ${paths.length} Lean modules · ${entries.length} note references · ${exportedEdges.length} relations`);

if (process.argv.includes("--update-snapshot")) {
  const directory = join(here, "snapshot");
  await mkdir(directory, {recursive:true});
  for (const name of ["graph.json","neug-logo.png"]) await cp(join(dist,name),join(directory,name));
}
