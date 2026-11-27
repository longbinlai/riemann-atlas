import { words, reviews, chapters } from "./locale.js";
import { drawSpectrum } from "./spectrum.js";
import { proofReturnPath } from "./navigation.js";

const $ = id => document.getElementById(id);
const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const external = (url, label, className = "") =>
  `<a class="${className}" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(label)}</a>`;
const laneColors = { analysis: "#bac6af", arithmetic: "#e5bb80", periods: "#c3a8bf", galois: "#9ebac6" };
const number = n => String(n).padStart(2, "0");
const query = new URLSearchParams(location.search);
let language = query.get("lang") === "en" ? "en" : "zh";
const translate = pair => pair?.[language === "en" ? 1 : 0] ?? "";
const t = key => translate(words[key]) || key;
const label = node => typeof node.title === "object" ? node.title[language] : node.title;
let graphData, nodes, steps, entries, outgoing, incoming, feedEdges;
let selected = "";
let returnPath = [];
let view = "list";
let limit = 15;
let renderedChapter = "";

function applyLanguage() {
  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  document.title = language === "en" ? "Riemann Proof Atlas" : "黎曼证明图谱 · Riemann Proof Atlas";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-label]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $("locale").innerHTML = (language === "zh" ? "EN" : "中文") + " <span aria-hidden='true'>↗</span>";
  $("locale").setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换为简体中文");
  $("back-label").textContent = language === "zh" ? "返回星图" : "Back to star map";
  for (const id of ["previous", "next"]) $(id).setAttribute("aria-label", t(id));
}

function updateUrl(hash = location.hash) {
  query.set("lang", language);
  history.replaceState(null, "", "?" + query + hash);
}
function select(id, { scroll = false, focus = false, traceInput = false } = {}) {
  if (nodes.get(id)?.kind !== "step") return;
  if (id !== selected) {
    const parent = returnPath.indexOf(id);
    if (parent !== -1) returnPath = returnPath.slice(0, parent);
    else if (traceInput && feedEdges.some((edge) => edge.from === id && edge.to === selected))
      returnPath.push(selected);
    else returnPath = [];
    if (returnPath.length) query.set("return", returnPath.join(","));
    else query.delete("return");
  }
  selected = id;
  query.set("step", id);
  updateUrl(scroll ? "#route" : location.hash);
  renderStep();
  if (scroll) $("route").scrollIntoView({ block: "start" });
  if (focus) $("detail").querySelector("h3").focus();
}
const stepButton = (step, traceInput = false) => `<button class="chip" data-step="${step.id}"${traceInput ? " data-input" : ""}>${number(step.order)} · ${safe(label(step))}</button>`;
const sourceLinks = ref => [
  ref.url ? external(ref.url, t("material")) : safe(t("noDirect")),
  ref.recordUrl ? external(ref.recordUrl, t("citationRecord")) : "",
  ...(ref.supplements || []).map(item => external(item.url, item.label)),
  !ref.url ? external("https://search.worldcat.org/search?q=" + encodeURIComponent(ref.title.slice(0, 200)), t("catalog")) : ""
].filter(Boolean).join(" · ");

function renderRoute() {
  const width = 1000;
  const height = 420;
  const columns = steps.length - 1;
  const positions = new Map(steps.map((step, i) => [
    step.id, [47 + (width - 95) * i / columns, 61 + Object.keys(laneColors).indexOf(step.lane) * 95 + (i % 2) * 12]
  ]));
  const edges = graphData.edges.filter(edge => edge.relation === "feeds");
  const route = edges.map(({ from, to }) => {
    const [x0, y0] = positions.get(from);
    const [x1, y1] = positions.get(to);
    const mid = (x0 + x1) / 2;
    return `<path class="edge" data-from="${from}" data-to="${to}" d="M${x0},${y0} C${mid},${y0} ${mid},${y1} ${x1},${y1}" />`;
  }).join("");
  $("graph").innerHTML = `<div class="graph-inner"><svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">${route}</svg>` +
    steps.map(step => {
      const [x, y] = positions.get(step.id);
      const title = safe(label(step));
      return `<button class="graph-node" style="--lane:${laneColors[step.lane]};left:${x / width * 100}%;top:${y / height * 100}%" data-step="${step.id}" aria-label="${number(step.order)} ${title}" aria-pressed="false">${number(step.order)}<span class="node-label" aria-hidden="true">${title}</span></button>`;
    }).join("") + "</div>";
  $("chapters").innerHTML = chapters.map(chapter => `<button class="chapter" type="button" data-step="${chapter.start}" aria-pressed="false"><span class="chapter-glyph" aria-hidden="true">${safe(chapter.glyph)}</span><b>${safe(translate(chapter.title))}</b><small>${safe(translate(chapter.subtitle))}</small></button>`).join("");
  $("legend").innerHTML = Object.entries(laneColors).map(([lane, color]) => `<span><i style="--lane:${color}"></i>${t(lane)}</span>`).join("") +
    `<small>${t("graphHelp")}</small>`;
}

function keepVisible(container, element) {
  if (!element || container.hidden) return;
  const parent = container.getBoundingClientRect();
  const child = element.getBoundingClientRect();
  if (child.left < parent.left + 25 || child.right > parent.right - 25) {
    container.scrollLeft += child.left - parent.left - (container.clientWidth - child.width) / 2;
  }
  if (container === $("sequence") && (child.top < parent.top || child.bottom > parent.bottom)) {
    container.scrollTop += child.top - parent.top - (container.clientHeight - child.height) / 2;
  }
}
function renderChapter(step) {
  const index = chapters.findLastIndex(chapter => nodes.get(chapter.start).order <= step.order);
  const current = chapters[index];
  for (const button of $("chapters").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", button.dataset.step === current.start);
  }
  const chapterKey = current.start + language;
  if (renderedChapter === chapterKey) return;
  renderedChapter = chapterKey;
  const start = nodes.get(current.start).order - 1;
  const end = chapters[index + 1] ? nodes.get(chapters[index + 1].start).order - 1 : steps.length;
  $("sequence").innerHTML = `<h3>${safe(translate(current.title))}</h3>` + steps.slice(start, end).map(item =>
    `<button style="--lane:${laneColors[item.lane]}" data-step="${item.id}" aria-pressed="false"><b>${number(item.order)}</b><span>${safe(label(item))}</span><small>§${item.section}</small></button>`
  ).join("");
}

function renderEvidence(step, citations, lean) {
  const branches = [
    [t("zhangNote"), "#cbbd9c", external(step.anchor, "§" + step.section + " ↗", "chip") +
      step.noteStatements.map(item => external(item.url, item.label + " · p. " + item.page, "chip")).join("")],
    [t("leanSources"), "#9ebac6", lean],
    [t("citedPapers"), "#e5bb80", citations.slice(0, 16).map(edge => {
      const ref = nodes.get(edge.to);
      return `<button type="button" class="chip" data-reference="${safe(ref.tag)}" title="${safe(ref.title)}" aria-label="${safe(ref.tag + ": " + ref.title)}">${safe(ref.tag)}</button>`;
    }).join("")]
  ];
  $("source-map").innerHTML = `<div class="source-root">${number(step.order)} · ${safe(label(step))}</div><div class="source-branches">` +
    branches.filter(([, , content]) => content).map(([title, color, content], index) =>
      `<div class="source-branch" style="--branch:${color}"><h4>${safe(title)}</h4><div class="chips">${content}</div>
      ${index === 2 && citations.length > 16 ? `<button class="more-citations" id="show-citations">${t("citedMore")} · ${citations.length} ↓</button>` : ""}</div>`
    ).join("") + "</div>";
}

function renderScaling() {
  return `<div class="scaling"><label for="lift-scale"><strong>${t("scalingDemo")}</strong></label>
    <p>${t("scalingModel")}</p><input id="lift-scale" type="range" min="-2" max="2" step=".125" value="0" aria-label="${t("scalingSlider")}">
    <div class="scale-bars" aria-hidden="true"><span>x/m</span><div><i id="reciprocal-bar"></i></div><span>m</span><div><i id="lift-bar"></i></div></div>
    <output id="lift-terms" for="lift-scale"></output></div>`;
}

function renderStep() {
  const step = nodes.get(selected);
  const parent = nodes.get(returnPath.at(-1));
  const back = new URLSearchParams({ lang: language, step: selected });
  for (const key of ["view", "lens"]) if (query.has(key)) back.set(key, query.get(key));
  if (returnPath.length) back.set("return", returnPath.join(","));
  if (query.get("map") === "sources") back.set("map", "sources");
  if (query.get("star") && selected === query.get("origin")) back.set("star", query.get("star"));
  if (query.get("via") && selected === query.get("origin")) back.set("via", query.get("via"));
  $("atlas-back").href = "./?" + back;
  $("reader-start").href = "./?lang="+language+"&step=scope&view=overview";
  $("reader-start").textContent = language==="zh"?"全图起点":"Map start";
  renderChapter(step);
  const inputs = (incoming.get(step.id) || []).filter(edge => edge.relation === "feeds").map(edge => nodes.get(edge.from));
  const outputs = parent ? [] : (outgoing.get(step.id) || []).filter(edge => edge.relation === "feeds").map(edge => nodes.get(edge.to));
  const related = new Set([...inputs, ...outputs].map(node => node.id));
  for (const button of document.querySelectorAll("#graph [data-step], #sequence [data-step]")) {
    button.setAttribute("aria-pressed", button.dataset.step === step.id);
    button.classList.toggle("related", related.has(button.dataset.step));
  }
  for (const path of $("graph").querySelectorAll(".edge")) {
    path.classList.toggle("active", path.dataset.to === step.id || (!parent && path.dataset.from === step.id));
  }
  for (const id of ["graph", "sequence"]) keepVisible($(id), $(id).querySelector('[aria-pressed="true"]'));
  $("step-index").textContent = `${number(step.order)} / ${number(steps.length)}`;
  $("route-progress").firstElementChild.style.width = (step.order / steps.length * 100) + "%";
  $("previous").disabled = step.order === 1;
  $("next").disabled = step.order === steps.length;
  $("previous").hidden = $("next").hidden = Boolean(parent);
  const citations = (outgoing.get(step.id) || []).filter(edge => edge.relation === "cites");
  const citeList = citations.map(edge => {
    const ref = nodes.get(edge.to);
    return `<li><small>[${safe(ref.tag)}] · ${safe(edge.details.join(" / "))}</small>${safe(ref.title)}<br>${sourceLinks(ref)}</li>`;
  }).join("");
  const refs = step.noteStatements.map(statement => external(statement.url, statement.label + " · p. " + statement.page, "chip")).join("");
  const lean = step.lean.map(anchor => external(anchor.url, anchor.declaration || anchor.name, "chip")).join("");
  if (view === "sources") renderEvidence(step, citations, lean);
  const pageLabel = step.pages[0] === step.pages[1] ? "p. " + step.pages[0] : "pp. " + step.pages.join("–");
  const following = parent ? null : steps[step.order];
  const dependency = (many, key) => many.length ? `<details class="source-accordion"><summary>${t(key)} · ${many.length}</summary><div class="chips">${many.map(node => stepButton(node, key === "prerequisites")).join("")}</div></details>` : "";
  const resume = parent
    ? `<p><button class="chip" data-step="${parent.id}">← ${language === "zh" ? "回到第 " + parent.order + " 步" : "Back to step " + parent.order} · ${safe(label(parent))}</button></p>`
    : "";
  $("detail").innerHTML = `${resume}<div class="step-code" style="--lane:${laneColors[step.lane]}"><span>${number(step.order)} · ${t(step.lane)}</span><span>§${step.section} · ${pageLabel}</span></div>
    <h3 tabindex="-1">${safe(label(step))}</h3>
    <p>${safe(translate(step.explainer))}</p>
    <dl>${["input", "idea", "output"].map(key => `<dt>${t(key)}</dt><dd>${safe(step[key][language])}</dd>`).join("")}</dl>
    ${step.formula ? `<div class="formula" aria-label="${t("formula")}">${safe(step.formula)}</div>` : ""}
    ${step.id === "scales" ? renderScaling() : ""}
    <div class="detail-links">${external(step.anchor, t("zhangNote") + " §" + step.section + " ↗", "chip")}</div>
    ${step.proof?.length ? `<details class="source-accordion" open><summary>${t("derivation")}</summary><ol class="proof-lines">${step.proof.map(line => `<li>${safe(line[language])}</li>`).join("")}</ol></details>` : ""}
    ${step.audit ? `<p class="callout"><strong>${t("auditItem")}</strong> · ${safe(step.audit[language])}</p>` : ""}
    ${refs ? `<details class="source-accordion"><summary>${t("noteStatements")}</summary><div class="chips">${refs}</div></details>` : ""}
    <details class="source-accordion"><summary>${t("leanSources")} · ${step.lean.length}</summary><div class="chips">${lean}</div></details>
    ${citations.length ? `<details class="source-accordion" id="step-citations"><summary>${t("citedPapers")} · ${citations.length}</summary><ul class="citations">${citeList}</ul></details>` : ""}
    ${dependency(inputs, "prerequisites")}${dependency(outputs, "nextSteps")}
    ${following ? `<div class="reader-next"><button class="button primary" data-step="${following.id}" data-focus="true">${safe(label(following))} →</button></div>` : ""}`;
  if (step.id === "scales") {
    const slider = $("lift-scale");
    const showTerms = () => {
      const ratio = 2 ** Number(slider.value);
      $("reciprocal-bar").style.width = (25 / ratio) + "%";
      $("lift-bar").style.width = (25 * ratio) + "%";
      $("lift-terms").textContent = `m/√x = ${ratio.toFixed(2)}   ·   x/m/√x = ${(1 / ratio).toFixed(2)}   ·   ${t("scalingSum")} = ${(ratio + 1 / ratio).toFixed(2)}`;
    };
    slider.addEventListener("input", showTerms);
    showTerms();
  }
}

function renderEntry(node) {
  const from = outgoing.get(node.id) || [];
  const to = incoming.get(node.id) || [];
  const citations = to.filter(edge => edge.relation === "cites");
  const relations = (edges, relation, field) => edges.filter(edge => edge.relation === relation).map(edge => nodes.get(edge[field]));
  const list = (items, key) => items.length ? `<h4>${t(key)} · ${items.length}</h4><p>${items.map(item =>
    item.url ? external(item.url, item.name || item.tag) : safe(item.name)).join(" · ")}</p>` : "";
  const citedAt = citations.length ? `<h4>${t("citedIn")}</h4>${citations.map(edge => `<p>${stepButton(nodes.get(edge.from))} · ${safe(edge.details.join(" / "))}</p>`).join("")}` : "";
  const body = node.kind === "lean" ? [
    `<p>${safe(node.name)} · ${external(node.url, t("openLean"))}</p>`,
    node.unreviewed ? `<p>${external(node.unreviewed.url, t("moduleAudit"))}${node.unreviewed.locators ? " · " + t("moduleAuditPlaces") : ""}</p>` : "",
    list(relations(from, "imports", "to"), "outbound"),
    list(relations(to, "imports", "from"), "inbound"),
    list(relations(from, "attributed", "to").map(item => ({ ...item, url: item.url || item.recordUrl, tag: item.title })), "referencedWorks")
  ].join("") : [
    `<p>${sourceLinks(node)}</p>`,
    node.state ? `<p>${safe(t(node.state))}</p>` : "",
    citedAt, list(relations(to, "attributed", "from"), "sourceModules"),
  ].join("");
  const tag = node.category === "record" ? t("records") : node.kind === "lean" ? "LEAN" : node.category === "lean-reference" ? "LEAN REF" : node.tag;
  const star = new URLSearchParams({lang:language,step:selected,map:"sources",star:node.id});
  return `<details class="result"><summary><strong>${safe(tag)}</strong><span>${safe(label(node))}</span></summary><div class="result-body"><p>${safe(translate(node.explainer))}</p><a href="./?${safe(star.toString())}">${language==="zh"?"进入这个节点的来源图":"Explore this source node"} →</a>${body}</div></details>`;
}
const normalized = value => String(value).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
function renderIndex() {
  const phrase = normalized($("search").value.trim());
  const filter = $("filter").value;
  const matches = entries.filter(node => {
    const category = node.category || node.kind;
    const searchText = normalized([node.tag, node.name, label(node), node.state].join(" "));
    return (filter === "all" || category === filter) && phrase.split(/\s+/).every(token => searchText.includes(token));
  });
  $("results").innerHTML = matches.slice(0, limit).map(renderEntry).join("");
  $("result-count").textContent = matches.length ?
    `${matches.length} ${t("results")} · ${t("matchesShown")} ${Math.min(matches.length, limit)}` : t("noResults");
  $("more").hidden = matches.length <= limit;
}

function renderReviews() {
  const url = key => key === "license" ? "https://creativecommons.org/licenses/by/4.0/" :
    graphData.sources[key] || nodes.get("ref:" + key)?.url || nodes.get("lean:" + key)?.url;
  const check = graphData.verification;
  const exactRun = check.run;
  const count = graphData.edges.filter(e=>e.relation==="term-dependency").length;
  const formalSummary = language==="zh"
    ? `本站用 SHA-256 核对了上游 CI 的编译清单，并将清单中的源码树、工具链、构建依赖和 ${check.modules} 个 Lean 模块逐项对回固定提交 ${graphData.snapshot.slice(0,12)}。该提交通过 lake build，五个出口的公理报告均只列出 propext、Classical.choice 和 Quot.sound。图中的 ${count} 条 Lean 调用可定位到实际证明行。MIT 的独立内核记录对应较早的可读版。`
    : `We checked the SHA-256 digest of the upstream CI manifest and matched its source tree, toolchain, build dependencies and ${check.modules} Lean module records to revision ${graphData.snapshot.slice(0,12)}. Its lake build passed. Each of the five exports lists only propext, Classical.choice and Quot.sound. The atlas traces ${count} Lean calls to their lines of use. The independent kernel reports at MIT concern the earlier readable edition.`;
  const reflectionCheck = language==="zh"
    ? `从与此提交清单散列吻合的 New.Main 编译产物中，本站读取了 Lean 的声明引用索引。最后两个零点反射引理使用的 ${check.compiled.uses.length} 条关键引用已与源码逐处核对。沿星图连线可查看调用位置和依赖定理的定义。`
    : `We read Lean’s declaration reference index from the New.Main artifact whose digest matches this revision’s manifest. We matched ${check.compiled.uses.length} references in the two reflection lemmas to their exact source ranges. Follow each edge to the call site and the definition it uses.`;
  const reflectionGraph = "./?lang="+language+"&step=reflection&map=sources&star=decl%3ANew.zeros_on_line";
  $("audit-content").innerHTML = `<article class="audit-card"><h3>${language==="zh"?"当前 Lean 提交的检查":"Checks on this Lean revision"}</h3><p>${safe(formalSummary)}</p><p>${safe(reflectionCheck)}</p><div class="chips"><a class="chip" href="${safe(reflectionGraph)}">${language==="zh"?"探索零点反射的引用 →":"Explore the reflection references →"}</a>${external(exactRun,language==="zh"?"构建与公理日志 ↗":"Build and axiom log ↗","chip")}${external(graphData.upstream+"/blob/"+graphData.snapshot+"/Challenge.lean","Challenge.lean ↗","chip")}</div></article>` + reviews.map(review => `<article class="audit-card">
    <h3>${safe(translate(review.title))}</h3><p>${safe(translate(review.body))}</p><div class="chips">
    ${review.links.map(([key, text]) => external(url(key), translate(text), "chip")).join("")}</div></article>`).join("") +
    `<article class="audit-card"><h3>${language === "zh" ? "五个 Lean 定理" : "Five Lean theorems"}</h3><ul>` +
    graphData.theorems.map(theorem => `<li>${external(theorem.url, theorem.declaration)} · ${safe(theorem.title[language])}</li>`).join("") +
    `</ul><p><code>${graphData.snapshot.slice(0, 12)}</code> · ${external(graphData.upstream + "/tree/" + graphData.snapshot, "Lean snapshot ↗")}</p></article>`;
}

function render() {
  applyLanguage();
  renderRoute();
  renderStep();
  renderIndex();
  renderReviews();
}

function switchView(mode) {
  view = mode;
  $("graph").hidden = mode !== "graph";
  $("sequence").hidden = mode !== "list";
  $("source-map").hidden = mode !== "sources";
  document.querySelector(".work-grid").dataset.view = mode;
  for (const name of ["graph", "list", "sources"]) $(name + "-mode").setAttribute("aria-pressed", name === mode);
  if (mode === "sources") renderStep();
  const container = mode === "graph" ? $("graph") : $("sequence");
  keepVisible(container, container.querySelector('[aria-pressed="true"]'));
}

applyLanguage();
drawSpectrum($("spectrum"), $("zero-prev"), $("zero-next"), $("zero-value"));
try {
  const response = await fetch("./graph.json");
  if (!response.ok) throw new Error("Graph HTTP " + response.status);
  graphData = await response.json();
  feedEdges = graphData.edges.filter(edge => edge.relation === "feeds");
  nodes = new Map(graphData.nodes.map(node => [node.id, node]));
  steps = graphData.nodes.filter(node => node.kind === "step").sort((a, b) => a.order - b.order);
  entries = graphData.nodes.filter(node => ["reference", "lean"].includes(node.kind));
  outgoing = new Map();
  incoming = new Map();
  for (const edge of graphData.edges) {
    if (!outgoing.has(edge.from)) outgoing.set(edge.from, []);
    if (!incoming.has(edge.to)) incoming.set(edge.to, []);
    outgoing.get(edge.from).push(edge);
    incoming.get(edge.to).push(edge);
  }
  selected = nodes.get(query.get("step"))?.kind === "step" ? query.get("step") : steps[0].id;
  returnPath = proofReturnPath(query.get("return"), selected, feedEdges);
  $("stepCount").textContent = steps.length;
  $("moduleCount").textContent = entries.filter(node => node.kind === "lean").length;
  $("refCount").textContent = entries.filter(node => node.category === "note-reference").length;
  $("engineVersion").textContent = "Node.js · " + graphData.engine;
  render();
  switchView(view);
  if (query.get("q")) {
    $("filter").value = "all";
    $("search").value = query.get("q");
    renderIndex();
  }
  if (["#route", "#audit", "#library"].includes(location.hash)) {
    document.querySelector(location.hash).scrollIntoView({block: "start", behavior: "instant"});
  }
  $("locale").addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    updateUrl();
    render();
    switchView(view);
  });
  for (const name of ["graph", "list", "sources"]) $(name + "-mode").addEventListener("click", () => switchView(name));
  $("previous").addEventListener("click", () => select(steps[nodes.get(selected).order - 2].id));
  $("next").addEventListener("click", () => select(steps[nodes.get(selected).order].id));
  document.addEventListener("click", event => {
    const target = event.target.closest("button[data-step]");
    if (target) {
      const narrow = matchMedia("(max-width: 750px)").matches;
      select(target.dataset.step, {
        scroll: Boolean(target.closest("#results")),
        traceInput: target.hasAttribute("data-input"),
        focus: Boolean(target.dataset.focus || target.closest("#detail") || (narrow && target.closest("#sequence")))
      });
      if (narrow && target.classList.contains("chapter")) document.querySelector(".workbench").scrollIntoView({ block: "start" });
    }
    const reference = event.target.closest("button[data-reference]");
    if (reference) {
      $("filter").value = "note-reference";
      $("search").value = reference.dataset.reference;
      resetIndex();
      const result = $("results").querySelector("details");
      if (result) result.open = true;
      $("library").scrollIntoView({ block: "start" });
    }
    if (event.target.id === "show-citations") {
      $("step-citations").open = true;
      $("step-citations").scrollIntoView({ block: "start" });
    }
  });
  function resetIndex() { limit = 15; renderIndex(); }
  $("search").addEventListener("input", resetIndex);
  $("filter").addEventListener("change", resetIndex);
  $("more").addEventListener("click", () => { limit += 20; renderIndex(); });
} catch (error) {
  console.error(error);
  $("detail").textContent = t("error");
}
