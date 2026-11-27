import { chapters } from "./locale.js";
import { createChart, positions, portraitPositions, portraitFrame } from "./star-chart.js";
import {
  lenses,
  lensHints,
  lensOf,
  relationship,
  paperTopics,
  proofReturnPath,
} from "./navigation.js";
if (["#audit", "#library"].includes(location.hash))
  location.replace("./reader.html" + location.search + location.hash);

const $ = (id) => document.getElementById(id);
const main = document.querySelector("main");
const compassBar = document.querySelector(".compass");
const chartToolbar = document.querySelector(".chart-toolbar");
const chartTravel = document.querySelector(".chart-travel");
const words = {
  skip: ["跳至星图", "Skip to map"],
  map: ["星图", "Star map"],
  reader: ["阅读室", "Reading room"],
  search: ["查找步骤或来源", "Search"],
  title: ["黎曼证明星图", "Riemann Proof Atlas"],
  layers: ["星图视图", "Graph views"],
  proofNav: ["证明导航", "Proof navigation"],
  nearby: ["当前步骤", "This step"],
  overview: ["全图", "Whole proof"],
  src: ["定理与来源", "Sources"],
  zoomIn: ["放大", "Zoom in"],
  zoomOut: ["缩小", "Zoom out"],
  fit: ["显示全图", "Fit map"],
  fitShort: ["适应", "Fit"],
  display: ["显示设置", "Display settings"],
  prev: ["上一页", "Previous page"],
  next: ["下一页", "Next page"],
  chapters: ["章节导航", "Chapters"],
  returnMap: ["↑ 回到图", "↑ Back to map"],
  library: ["论文与代码 ↗", "Papers & code ↗"],
  close: ["关闭", "Close"],
  paper: ["论文与书目", "Publication"],
  note: ["笔记", "Note"],
  step: ["证明步骤", "Proof step"],
  result: ["定理与命题", "Numbered result"],
  lean: ["Lean 对照", "Lean module"],
  before: ["它用到了", "Uses"],
  after: ["由此通往", "Leads to"],
  read: ["阅读这一步", "Read this step"],
  trace: ["追踪定理与出处", "Trace results & sources"],
  return: ["回到证明依赖", "Back to dependencies"],
  open: ["打开原文", "Open original"],
  catalog: ["查找馆藏", "Find in catalogue"],
  credit: ["来源考据致谢 Robin Zhang", "Source research by Robin Zhang"],
  related: ["相连节点", "Connected stars"],
  feeds: ["导览中的推导依赖", "Proof-route dependency"],
  discusses: ["笔记中的对应陈述", "Statement in the note"],
  "used-in": ["笔记内的推导关系", "Used in the note’s argument"],
  "published-in": ["原文出处", "Published in"],
  "cites-result": ["本节引用的编号结果", "Numbered result cited here"],
  cites: ["本节书目引用", "Section citation"],
  "maps-to": ["形式化代码对照", "Formal counterpart"],
  noteEdge: ["笔记对应章节", "Companion note section"],
  evidence: ["核对引文位置", "Inspect citation"],
  near: ["相邻结果", "Linked results"],
  material: ["文献出处", "Publication"],
  use: ["在笔记中的作用", "Role in the note"],
  mention: ["引用位置", "Citation locator"],
  chain: ["连接", "Connection"],
  inspect: ["查看关系", "Inspect connections"],
  sourceStar: ["查看它的来源图", "Explore its sources"],
  context: ["所在步骤", "Reading context"],
  empty: [
    "没有找到星体。可在阅读室搜索全部书目与代码。",
    "No stars match. Search the reading room for the full bibliography and code.",
  ],
  hint: [
    "单击选中 · 双击查看来源 · 点连线看推导",
    "Click to select · Double-click for sources · Click a line for reasoning",
  ],
  touchHint: [
    "点按选中 · 连点两次查看来源 · 点连线看推导",
    "Tap to select · Double-tap for sources · Tap a line for reasoning",
  ],
  resultLegend: ["编号结果", "Result"],
  paperLegend: ["论文", "Publication"],
  leanLegend: ["Lean", "Lean"],
  routeLegend: ["推导方向", "Proof flow"],
  noteLink: ["查看笔记页", "Open note page"],
  sourceHint: [
    "选择相邻星体可继续追踪",
    "Select a neighbouring star to trace it",
  ],
  searchTip: [
    "查找步骤、定理编号、作者或论文",
    "Find a step, result number, author or paper",
  ],
  method: ["方法与公式", "Method or formula"],
  declaration: ["Lean 声明", "Lean declaration"],
  "named-input": ["本节涉及的方法", "Method discussed here"],
  "formalizes-method": ["方法的 Lean 对照", "Lean formalization of the method"],
  "uses-method": ["这一步应用的方法", "Method applied in this step"],
  "documented-in": ["方法出处", "Documented in"],
  "formal-statement": ["对应形式化结论", "Formal conclusion"],
  "declared-in": ["源码定义位置", "Declared in"],
  "term-dependency": [
    "Lean 证明中的直接调用",
    "Direct use in Lean proof source",
  ],
  "compiler-reference": [
    "Lean 编译器解析的引用",
    "Reference resolved by the Lean compiler",
  ],
  stepPrev: ["上一步", "Previous step"],
  stepNext: ["下一步", "Next step"],
  nebula: ["星云浓度", "Nebula intensity"],
  skyOff: ["关闭", "Off"], skySoft: ["微光", "Subtle"], skyDeep: ["深空", "Deep"], skyVivid: ["浓郁", "Vivid"],
  external: ["外部 Lean 模块", "External Lean module"],
  imports: ["源码直接导入", "Direct module import"],
  attributed: ["模块登记的文献", "Module bibliography"],
  "formal-anchor": ["本步的 Lean 声明", "Lean declaration for this step"],
  formalEdges: ["Lean 源码", "Lean source"],
  callEdges: ["声明调用", "Declaration calls"],
  atCall: ["查看实际调用行", "Open call site"],
  relationFilter: ["选择关系类型", "Filter relations"],
  allEdges: ["全部关系", "All relations"],
  inImports: ["哪些模块导入它", "Imported by"],
  outImports: ["它直接导入", "Imports"],
  otherEdges: ["证明与出处", "Proof & sources"],
  repo: ["打开依赖仓库", "Open dependency repository"],
};
const shortNames = [
  ["问题的起点", "The question"],
  ["素数信号", "Prime signal"],
  ["周期策略", "Period strategy"],
  ["Frobenius 筛选", "Frobenius filter"],
  ["扣除主项", "Main term"],
  ["特征与尺度", "Characters"],
  ["Theta 提升", "Theta lifts"],
  ["Galois 表示", "Galois representations"],
  ["积分格", "Integral lattices"],
  ["短形式", "Short forms"],
  ["投影分母", "Denominators"],
  ["Selmer 条件", "Selmer conditions"],
  ["数域与扭曲", "Fields & twists"],
  ["共轭对偶", "Conjugation"],
  ["例外扭曲", "Exceptional twists"],
  ["分母预算", "Denominator bound"],
  ["行列式下界", "Determinant bound"],
  ["主项对消", "Cancellation"],
  ["参数平衡", "Scale balance"],
  ["单边界", "One-sided bound"],
  ["Mellin 变换", "Mellin transform"],
  ["右侧无零点", "No zeros on the right"],
  ["临界线", "Critical line"],
];
const noteNames = {
  1.1: ["Dirichlet GRH", "Dirichlet GRH"],
  1.2: ["长区间素数和界", "Prime sums on long windows"],
  2.1: ["区间估计排除零点", "Zero exclusion from window bounds"],
  2.2: ["积分核的集中", "Integral-kernel concentration"],
  2.3: ["由区间上界推出 Dirichlet GRH", "From the window bound to Dirichlet GRH"],
  3.1: ["修正素数和的恒等式", "Corrected prime-sum identity"],
  4.1: ["自守 Galois 表示", "Automorphic Galois representations"],
  4.2: ["像空间的余维", "Codimension of the images"],
  4.3: ["平均斜率下界", "Lower bound for mean slope"],
  5.1: ["投影分母的界", "Projection denominator bound"],
  5.3: ["上同调群阶的界", "Bounds on cohomology orders"],
  5.5: ["例外扭曲的区间选择", "Windows for exceptional twists"],
  6.1: ["参数不等式", "Parameter inequality"],
  6.3: ["在长区间实现参数", "Realizing parameters on long windows"],
};
const types = {
  Theorem: "定理",
  Corollary: "推论",
  Lemma: "引理",
  Proposition: "命题",
  Conjecture: "猜想",
};
const activeColor = "#e5bb80";
const proofColor = "#a6aba0";
const colors = {
  step: "#d1d2c7",
  result: "#e5bb80",
  method: "#c3a8bf",
  note: "#cbbd9c",
  reference: "#9ebac6",
  lean: "#a8c3a6",
  external: "#a8c3a6",
  declaration: "#a8c3a6",
};
const major = new Set([1, 3, 4, 7, 9, 12, 16, 17, 18, 23]);
const pageSize = 8;
const escape = (val) =>
  String(val ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const num = (n) => String(n).padStart(2, "0");
let lang,
  mode,
  stepId,
  starId,
  page,
  edgeSelection = null,
  chart,
  ancestry = false,
  relationFilter = "allEdges";
let graph,
  nodes,
  steps,
  stepsByChapter,
  sourceEdges,
  feedEdges,
  visibleSearch,
  searchable,
  adj,
  query;
let nebula = "soft";
let trail = [];
let layout = "follow",
  lens = "note";
let returns = [];
const say = (zh, en) => (lang === "zh" ? zh : en);
try {
  const stored=localStorage.getItem("riemann-atlas-nebula");
  if (["off","soft","deep","vivid"].includes(stored)) nebula=stored;
} catch {}
const tr = (pair) => pair?.[lang === "en" ? 1 : 0] || "";
const t = (key) => tr(words[key]);
const field = (obj) => (typeof obj === "string" ? obj : obj?.[lang] || "");
const isStep = (id) => nodes.get(id)?.kind === "step";
const nodeClass = (node) =>
  node.kind === "reference"
    ? node.id === "ref:zhang-note"
      ? "note"
      : "paper"
    : node.kind;
const label = (node) => {
  if (node.kind === "result")
    return (
      (node.tag ? node.tag + " · " : "") +
      (lang === "zh"
        ? node.title.replace(/^\w+/, (s) => types[s] || s)
        : node.title)
    );
  if (node.id === "ref:zhang-note")
    return lang === "zh" ? "Robin Zhang 的笔记" : "Robin Zhang’s note";
  return field(node.title);
};
const short = (node) =>
  node.kind === "step"
    ? tr(shortNames[node.order - 1])
    : node.id.startsWith("note:")
      ? node.id.slice(5) + " · " + resultName(node)
      : paperTopics[node.id.slice(7)] && node.kind === "result"
        ? tr(paperTopics[node.id.slice(7)]) + " · " + node.tag
        : ["result", "method", "declaration"].includes(node.kind)
          ? label(node)
          : node.id === "ref:zhang-note"
            ? "Robin Zhang"
            : node.tag || (node.name.endsWith("/Main") ? node.name : node.name.split("/").pop());
const edgeName = (e) => t(e.relation === "note" ? "noteEdge" : e.relation);
const other = (e, id) => (e.from === id ? e.to : e.from);
const edgeKey = (e) => JSON.stringify([e.from, e.to, e.relation]);
const linkTo = (node, neighbour) => (adj.get(node) || []).filter((e) => other(e, node) === neighbour);
function entryLink() {
  const info = trail.at(-1);
  const parent = trail.at(-2);
  if (!parent) return null;
  const links = linkTo(info.id, parent.id);
  return info.via ? links.find((e) => edgeKey(e) === info.via) : links.length === 1 ? links[0] : null;
}
const isCall = (e) =>
  e.relation === "term-dependency" || e.relation === "compiler-reference";
const chapterOf = (step) =>
  stepsByChapter.findLastIndex((start) => start <= step.order);
const resultName = (node) => tr(noteNames[node.id.slice(5)]);
function loadState() {
  query = new URLSearchParams(location.search);
  lang = query.get("lang") === "en" ? "en" : "zh";
  mode = query.get("map") === "sources" ? "sources" : "dependencies";
  stepId = isStep(query.get("step")) ? query.get("step") : steps[0].id;
  starId =
    mode === "sources" && nodes.has(query.get("star"))
      ? query.get("star")
      : stepId;
  layout = query.get("view") === "overview" ? "overview" : "follow";
  returns = proofReturnPath(query.get("return"), stepId, feedEdges);
  trail = (Array.isArray(history.state?.trail) ? history.state.trail : [])
    .map((item) => typeof item === "string" ? { id: item } : item)
    .filter((item) => nodes.has(item?.id));
  if (trail[0]?.id !== stepId || trail.at(-1)?.id !== starId) {
    trail = [{ id: stepId }];
    if (starId !== stepId) {
      const incoming = (adj.get(starId) || []).find((e) => edgeKey(e) === query.get("via"));
      const parent = incoming && other(incoming, starId);
      if (parent && parent !== stepId) trail.push({ id: parent });
      trail.push({ id: starId, via: incoming && edgeKey(incoming) });
    }
  }
  page = Math.max(0, parseInt(query.get("page"), 10) || 0);
  edgeSelection = null;
  lens = chooseLens(starId, query.get("lens") || (query.has("rel") ? "all" : ""));
  ancestry = mode === "dependencies" && query.get("path") === "upstream";
  relationFilter = [
    "inImports",
    "outImports",
    "otherEdges",
    "formalEdges",
    "callEdges",
  ].includes(query.get("rel"))
    ? query.get("rel")
    : "allEdges";
  if (query.get("edgeFrom") && query.get("edgeTo")) {
    const options = mode === "sources" ? adj.get(starId) || [] : feedEdges;
    const kind = query.get("edgeRel");
    edgeSelection =
      options.find(
        (e) => e.from === query.get("edgeFrom") && e.to === query.get("edgeTo") && (!kind || kind === e.relation),
      ) || null;
    if (mode === "sources" && edgeSelection && lens !== "all")
      lens = lensOf(edgeSelection);
    if (
      mode === "dependencies" &&
      edgeSelection &&
      edgeSelection.from !== stepId &&
      edgeSelection.to !== stepId
    )
      layout = "overview";
  }
}
function save(replace = false) {
  const p = new URLSearchParams({ lang, step: stepId });
  if (returns.length) p.set("return", returns.join(","));
  if (layout === "overview") p.set("view", "overview");
  if (mode === "dependencies" && ancestry) p.set("path", "upstream");
  if (mode === "sources") {
    p.set("map", "sources");
    if (starId !== stepId) p.set("star", starId);
    if (page) p.set("page", page);
    p.set("lens", lens);
    const incoming = entryLink();
    if (incoming) p.set("via", edgeKey(incoming));
    Object.assign(trail.at(-1), { lens, page, relationFilter });
  }
  if (mode === "sources" && relationFilter !== "allEdges")
    p.set("rel", relationFilter);
  if (edgeSelection) {
    p.set("edgeFrom", edgeSelection.from);
    p.set("edgeTo", edgeSelection.to);
    if (mode === "sources") p.set("edgeRel", edgeSelection.relation);
  }
  const dest = "?" + p;
  if (location.search !== dest || location.hash)
    history[replace ? "replaceState" : "pushState"](
      { trail, atlasDepth: (history.state?.atlasDepth || 0) + (replace ? 0 : 1) },
      "",
      dest,
    );
}
function reader(hash, term = "") {
  const p = new URLSearchParams({ lang, step: stepId });
  if (returns.length) p.set("return", returns.join(","));
  if (layout === "overview") p.set("view", "overview");
  if (mode === "sources") {
    p.set("map", "sources");
    p.set("origin", stepId);
    p.set("star", starId);
    p.set("lens", lens);
    const incoming = entryLink();
    if (incoming) p.set("via", edgeKey(incoming));
  }
  if (term) p.set("q", term);
  return "./reader.html?" + p + "#" + hash;
}
function go(id, nextMode = mode, { reset = false, replace = false, requestedLens, traceInput = false, via } = {}) {
  if (!nodes.has(id)) return;
  if (!isStep(id)) nextMode = "sources";
  if (id === starId && nextMode === mode && !edgeSelection && !reset && !requestedLens)
    return;
  if (nextMode === "dependencies" && id !== stepId) {
    const index = returns.indexOf(id);
    const back = feedEdges.some((e) => e.from === id && e.to === stepId);
    const tracing = traceInput || (mode === "dependencies" && layout === "follow" && !reset);
    if (index !== -1) returns = returns.slice(0, index);
    else if (back && tracing) {
      returns.push(stepId);
      layout = "follow";
      ancestry = false;
    } else returns = [];
    stepId = id;
  }
  const oldMode = mode;
  if (oldMode === "sources") Object.assign(trail.at(-1), { lens, page, relationFilter });
  if (nextMode === "dependencies" || trail[0]?.id !== stepId) trail = [{ id: stepId }];
  const earlier = trail.findIndex((item) => item.id === id);
  trail = earlier < 0 ? [...trail, { id, via: via && edgeKey(via) }] : trail.slice(0, earlier + 1);
  starId = nextMode === "dependencies" ? stepId : id;
  mode = nextMode;
  edgeSelection = null;
  const previousView = mode === "sources" && !requestedLens ? trail.at(-1) : {};
  if (mode === "sources")
    lens = chooseLens(id, requestedLens || previousView.lens || (!isStep(id) ? "all" : oldMode === "sources" ? lens : ""));
  page = previousView.page || 0;
  relationFilter = previousView.lens === lens ? previousView.relationFilter || "allEdges" : "allEdges";
  save(replace);
  render(reset);
}
function openStar(id) {
  if (mode === "dependencies") {
    if (stepId !== id) go(id, "dependencies");
    go(id, "sources", { reset: true });
    if (chartToolbar.getBoundingClientRect().top < compassBar.getBoundingClientRect().bottom)
      chartToolbar.scrollIntoView({ block: "start" });
  } else go(id);
}
const goButton = (id, txt = short(nodes.get(id))) =>
  `<button data-star="${escape(id)}">${escape(txt)}</button>`;
const action = (attrs, txt, icon = "↗") =>
  `<a class="action" ${attrs}>${escape(txt)}<span aria-hidden="true">${icon}</span></a>`;
const external = (url, txt) =>
  action(
    `href="${escape(url)}" target="_blank" rel="noopener noreferrer"`,
    txt,
  );
const change = (id, txt, m, via) =>
  `<button class="action" data-star="${escape(id)}" data-mode="${m}"${via ? ` data-via="${escape(edgeKey(via))}"` : ""}>${escape(txt)} <span>→</span></button>`;
const pills = (heading, ids) =>
  ids.length
    ? `<div class="inspect-key">${escape(heading)}</div><div class="chips">${ids.map((id) => goButton(id)).join("")}</div>`
    : "";
function notePages(details) {
  return [
    ...new Set(details.map((s) => s.match(/^p\. (\d+)/)?.[1]).filter(Boolean)),
  ]
    .sort((a, b) => Number(a) - Number(b))
    .map((p) =>
      external(graph.noteUrl + "#page=" + p, t("noteLink") + " · " + p),
    )
    .join("");
}
function setSide(content) {
  $("inspector").innerHTML = content;
  document.querySelector(".reading-column").scrollTop = 0;
}
function syncNavigationOffsets() {
  main.style.setProperty("--compass-height", compassBar.offsetHeight + "px");
  main.style.setProperty("--travel-height", chartTravel.offsetHeight + "px");
}
function focusReading() {
  const heading = $("relation-title") || $("step-guide-title") || $("inspector").querySelector("h2");
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  const detail = heading.closest(".relation-detail, .source-heading") || heading;
  const box = detail.getBoundingClientRect();
  const toolbar = compassBar.getBoundingClientRect();
  const travel = chartTravel.getBoundingClientRect();
  const reading = document.querySelector(".reading-column").getBoundingClientRect();
  const mobile = matchMedia("(max-width: 760px)").matches;
  const visibleTop = mobile && travel.top <= toolbar.bottom + 1 ? travel.bottom : toolbar.bottom;
  if (box.top < Math.max(visibleTop, reading.top) || box.bottom + 70 > Math.min(innerHeight, reading.bottom))
    detail.scrollIntoView({ block: mobile ? "start" : "nearest" });
}
function selectEdge(edge) {
  if (!edge) return;
  edgeSelection = edge;
  save();
  stepGuide();
  draw();
  inspector();
  focusReading();
}
function alreadyOnPath(id) {
  return id !== starId && trail.some((item) => item.id === id);
}
function inspectSourceNode(id, exactEdge) {
  const node = nodes.get(id);
  if (mode === "sources" && id !== starId) {
    const via = exactEdge || filteredEdges()
      .slice(page * pageSize, (page + 1) * pageSize)
      .find((candidate) => other(candidate, starId) === id);
    if (alreadyOnPath(id) || node.kind === "reference") {
      if (via) {
        selectEdge(via);
        return true;
      }
    }
    if (isStep(id)) {
      go(id, "dependencies");
    } else {
      go(id, "sources", { via });
    }
    focusReading();
    return true;
  }
  go(id);
}
function sourceRelation(edge) {
  const incoming = edge.to === starId;
  if (edge.relation === "used-in")
    return incoming ? say("笔记中用到的前提", "Input in the note") : say("笔记中用到它的结论", "Conclusion that uses this");
  if (edge.relation === "imports")
    return incoming ? t("inImports") : t("outImports");
  if (edge.relation === "uses-method" && !incoming) return edgeName(edge);
  if (edge.relation === "uses-method") return say("应用于这一证明步骤", "Applied at this proof step");
  return edgeName(edge);
}
const sourceSections = {
  support: ["陈述、前提与代码", "Statements, inputs and code"],
  use: ["用到当前结果的地方", "Where this result is used"],
  original: ["文献与原文", "Publications and original text"],
  proof: ["对应的证明步骤", "Related proof steps"],
  visited: ["已在当前路径", "Already on this path"],
};
const sectionOrder = Object.keys(sourceSections);
function sourceSection(edge) {
  const id = other(edge, starId);
  if (alreadyOnPath(id)) return "visited";
  if (isStep(id)) return "proof";
  if (nodes.get(id).kind === "reference") return "original";
  if (edge.from === starId && (edge.relation === "used-in" || isCall(edge))) return "use";
  return "support";
}
function explainEdge(e) {
  return relationship(e, nodes.get(e.from), nodes.get(e.to), lang, short);
}
function routeEdges(id, forward = false) {
  return feedEdges
    .filter((e) => (forward ? e.from === id : e.to === id))
    .sort(
      (a, b) => nodes.get(other(a, id)).order - nodes.get(other(b, id)).order,
    );
}
function routeChoices(id, direction) {
  const forward = direction === "forward";
  const edges = routeEdges(id, forward);
  if (!edges.length) return "";
  const heading = forward
    ? edges.length > 1
      ? say("从这里分支 · 选择一条继续", "Choose a branch to follow")
      : say("沿主线继续", "Continue the proof")
    : say("这一步用到了什么", "What this step uses");
  const buttons = edges
    .map((e) => {
      const n = nodes.get(forward ? e.to : e.from);
      return `<button class="route-hop" data-star="${escape(n.id)}" data-mode="dependencies"${forward ? "" : " data-input"}><span><small>${num(n.order)}</small> ${escape(short(n))}<i aria-hidden="true">${forward ? "→" : "↖"}</i></span><em>${escape(explainEdge(e))}</em></button>`;
    })
    .join("");
  return `<section class="route-choices"><h3>${heading}</h3>${buttons}</section>`;
}
function stepGuide() {
  const guide = $("step-guide");
  guide.hidden = mode !== "dependencies" || Boolean(edgeSelection);
  if (guide.hidden) {
    guide.replaceChildren();
    return;
  }
  const step = nodes.get(stepId);
  const inputs = routeChoices(stepId, "back");
  const methods = (adj.get(stepId) || []).filter((edge) =>
    edge.from === stepId && ["named-input", "uses-method"].includes(edge.relation));
  const methodLinks = methods.length
    ? `<div class="method-links"><span>${say("本步的具名方法", "Methods in this step")}</span><div class="chips">${methods.map((edge) =>
        `<button data-star="${escape(edge.to)}" title="${escape(t(edge.relation))}">${escape(short(nodes.get(edge.to)))} ↗</button>`).join("")}</div></div>`
    : "";
  guide.innerHTML = `<div class="step-reading">
    <p class="step-kicker">${escape(say("第 " + step.order + " 步", "Step " + num(step.order)))}</p>
    <h2 id="step-guide-title" tabindex="-1">${escape(label(step))}</h2>
    <p>${escape(tr(step.explainer))}</p>
  </div>${inputs || (returns.length ? `<p class="branch-end">${say("这条分支从这里开始。", "This branch starts here.")}</p>` : "")}${methodLinks}`;
}
function sourceEntries(id) {
  const available = new Set((adj.get(id) || []).map(lensOf));
  return `<div class="evidence-entries"><span>${say("这一步的依据", "Evidence for this step")}</span><div>${[
    "note",
    "paper",
    "lean",
  ]
    .filter((k) => available.has(k))
    .map(
      (k) => `<button data-entry="${k}">${escape(tr(lenses[k]))} ↗</button>`,
    )
    .join("")}</div></div>`;
}
function edgeDetails(e, inline = false) {
  const a = nodes.get(e.from),
    b = nodes.get(e.to),
    locs = e.details.filter((x) => /^p\.\s*\d/.test(x));
  const material =
    e.relation === "note"
      ? a.anchor
      : e.relation === "attributed"
        ? b.recordUrl
        : isCall(e) || e.relation === "declared-in"
          ? a.url
          : b.url;
  const role = e.relation === "cites-result" ? tr(b.role) : "";
  const destination = inline ? nodes.get(other(e, starId)) : null;
  const publication = destination?.kind === "reference";
  const otherCitations = publication && !alreadyOnPath(destination.id) &&
    (adj.get(destination.id) || []).some((link) => !trail.some((item) => item.id === other(link, destination.id)));
  const visit = otherCitations
    ? change(destination.id, say("查看这份文献的其他关联", "Other connections to this work"), "sources", e)
    : "";
  const noteLinks = notePages(locs);
  const openMaterial = material && !noteLinks.includes(`href="${escape(material)}"`)
    ? external(material, e.relation === "attributed" ? say("查仓库书目", "Repository bibliography") : t("open"))
    : "";
  const title = inline ? "h3" : "h2";
  return `<section class="relation-detail"><div class="instrument">${escape(t("chain"))}<button id="dismiss" aria-label="${t("close")}">×</button></div><${title} id="relation-title">${escape(inline ? sourceRelation(e) : edgeName(e))}</${title}>
    <p class="edge-path">${escape(short(a))}${inline ? " · " : " → "}${escape(short(b))}</p>
    ${publication ? `<p class="fine">${escape(field(destination.title))}</p>` : ""}
    <p class="explanation">${escape(explainEdge(e))}</p>
    ${role ? `<p>${escape(role)}</p>` : ""}${locs.length ? `<p class="fine">${escape(locs.join(" / "))}</p>` : ""}
    ${inline ? "" : pills(t("related"), [a.id, b.id])}<div class="actions">${isCall(e) ? external(e.details[0], t("atCall")) : ""}
    ${noteLinks}${openMaterial}${visit}</div></section>`;
}
function inspector() {
  const node = nodes.get(starId),
    step = nodes.get(stepId);
  if (edgeSelection && mode === "dependencies") {
    setSide(edgeDetails(edgeSelection));
    return;
  }
  const rels = adj.get(starId) || [];
  const prior = trail.at(-2)?.id;
  const enteredBy = entryLink();
  const citedRole = enteredBy?.relation === "cites-result" ? tr(nodes.get(enteredBy.to).role) : "";
  const locatorLinks = enteredBy ? isCall(enteredBy)
    ? external(enteredBy.details[0], t("atCall"))
    : notePages(enteredBy.details) : "";
  const key =
    node.kind === "result"
      ? node.work === "ref:zhang-note"
        ? say("笔记里的编号结果", "Result in the note")
        : say("文献里的编号结果", "Result in the literature")
      : t(nodeClass(node));
  const heading =
    node.kind === "result"
      ? label(node) +
        " · " +
        (node.work === "ref:zhang-note"
          ? resultName(node)
          : tr(paperTopics[node.id.slice(7)]))
      : ["lean", "external"].includes(node.kind) ||
          (node.kind === "reference" && node.id !== "ref:zhang-note")
        ? short(node)
        : label(node);
  const arrived =
    mode === "sources" && prior
      ? `<div class="arrival"><h3>${say("为什么连到这里", "Why this is linked")}</h3>
        <small>${enteredBy ? escape(short(nodes.get(prior)) + " · " + sourceRelation(enteredBy)) : say("单独打开的材料", "Opened directly")}</small>
        <p>${escape(enteredBy ? explainEdge(enteredBy) : say("可以在下方查看这个条目的关联。顶部记录了证明中的起点。", "The related materials below show the available links. The proof step is marked above."))}</p>
        ${citedRole ? `<p>${escape(citedRole)}</p>` : ""}
        ${locatorLinks ? `<div class="actions">${locatorLinks}</div>` : ""}</div>`
      : "";
  const intro = `<header class="source-heading"><div class="instrument"><span>${escape(key)}</span></div><h2>${escape(heading)}</h2></header>`;
  if (mode === "dependencies") {
    const after = feedEdges.some((e) => e.from === stepId);
    const finish = after
      ? ""
      : `<button class="finish-route" data-entry="lean">${say("查看最终的 Lean 定理", "Open the final Lean statements")} →</button>`;
    setSide(
      (returns.length ? "" : routeChoices(stepId, "forward")) +
        finish +
        sourceEntries(stepId) +
        `<details class="math-detail"><summary>${say("查看数学表述", "Show the mathematical statement")}</summary><p>${escape(field(step.output))}</p>${step.formula ? `<div class="selected-formula">${escape(step.formula)}</div>` : ""}</details><div class="actions">${action(`href="${reader("route")}"`, t("read"))}</div>`,
    );
    return;
  }
  const ctx = rels
    .filter((e) => e.from === stepId)
    .flatMap((e) => e.details)
    .filter((s) => /^p\. /.test(s));
  const source =
    node.id === "ref:zhang-note"
      ? step.anchor
      : node.kind === "lean"
        ? step.lean.find((a) => "lean:" + a.name === node.id)?.url || node.url
        : node.url;
  let material = source
    ? locatorLinks.includes(`href="${escape(source)}"`)
      ? ""
      : external(source, node.kind === "result" ? say("打开原始陈述", "Open the statement") : t("open"))
    : node.repo
      ? external(node.repo, t("repo"))
      : node.kind === "reference"
        ? external(
            "https://search.worldcat.org/search?q=" +
              encodeURIComponent(node.title),
            t("catalog"),
          )
        : "";
  if (node.work !== "ref:zhang-note") material += notePages(ctx);
  const technical =
    node.kind === "declaration"
      ? node.declaration
      : ["lean", "external"].includes(node.kind)
        ? node.name
        : "";
  const bibliographic =
    node.kind === "reference" && node.id !== "ref:zhang-note"
      ? `<p class="fine">${escape(field(node.title))}</p>`
      : "";
  const list = filteredEdges(),
    start = page * pageSize;
  const visibleConnections = list.slice(start, start + pageSize);
  const hasNext = list.some((edge) => {
    const dest = nodes.get(other(edge, starId));
    return !alreadyOnPath(dest.id) && !isStep(dest.id) && dest.kind !== "reference";
  });
  let previousSection;
  const neighbours =
    visibleConnections
      .map((e, i) => {
        const dest = nodes.get(other(e, starId));
        const selected = edgeSelection === e;
        const seen = alreadyOnPath(dest.id);
        const preview = seen || dest.kind === "reference";
        const section = sourceSection(e);
        const sectionLabel = previousSection === section ? "" : `<h4>${escape(tr(sourceSections[section]))}</h4>`;
        previousSection = section;
        const locator = e.details.find((item) => /^p\. \d/.test(item));
        const relation = sourceRelation(e) + (locator ? " · " + locator : "");
        const role = !seen && e.relation === "cites-result" ? tr((nodes.get(e.to)).role) : "";
        const why = preview ? "" :
          `<button class="why-link" data-wire="${start + i}" aria-expanded="${selected}" aria-label="${escape(say("查看关系", "Inspect connection") + " · " + short(dest))}">ⓘ</button>`;
        return `${sectionLabel}<div class="neighbour${seen ? " seen" : ""}"><button data-star="${escape(dest.id)}" data-source-neighbour="${start + i}"${preview ? ` aria-expanded="${selected}"` : ""}><small>${escape(relation)}</small><b>${escape(short(dest))}</b>${role ? `<span class="source-role">${escape(role)}</span>` : ""}<i aria-hidden="true">${preview ? "ⓘ" : "›"}</i></button>${why}</div>${selected ? edgeDetails(e, true) : ""}`;
      })
      .join("") ||
    `<p>${say("当前图层没有可继续追溯的材料。", "There are no further links on this layer.")}</p>`;
  const work = nodes.get(node.work);
  const publication = work
    ? `<div class="citation-work"><small>${work.id === "ref:zhang-note" ? say("来源笔记", "Source note") : t("material")}</small>${escape(work.id === "ref:zhang-note" ? short(work) : field(work.title))}</div>`
    : "";
  const applications = rels.filter((edge) =>
    edge.relation === "uses-method" && edge.to === starId && !visibleConnections.includes(edge));
  const proofUse = applications.length
    ? `<section class="route-choices"><h3>${say("在证明中用在哪里", "Where the proof uses this")}</h3>${applications.map((edge) => {
        const use = nodes.get(edge.from);
        return `<button class="route-hop" data-star="${escape(use.id)}" data-mode="dependencies"><span><small>${num(use.order)}</small> ${escape(short(use))}<i aria-hidden="true">→</i></span><em>${escape(explainEdge(edge))}</em></button>`;
      }).join("")}</section>`
    : "";
  const onward =
    node.kind === "step" && node.id !== stepId
      ? change(
          node.id,
          say("从这一步继续主线", "Follow the proof from this step"),
          "dependencies",
        )
      : "";
  setSide(
    intro +
      arrived +
      `<section class="source-summary"><h3>${node.kind === "result" ? say("这个结论说什么", "What this states") : say("这个条目的内容", "What this covers")}</h3><p class="explanation">${escape(tr(node.explainer))}</p></section>` +
      proofUse +
      publication +
      bibliographic +
      (technical
        ? `<code class="formal-name">${escape(technical)}</code>`
        : "") +
      `<div class="actions">${material}${onward}</div><div class="neighbours"><h3>${say("相关材料", "Related materials")}</h3>${list.length && !hasNext ? `<p class="branch-end">${say("这条路径到此为止。下方可以打开出处或查看已读条目之间的关系。", "This branch ends here. Open a source below or inspect a connection along the path you took.")}</p>` : ""}${neighbours}</div>`,
  );
}
const priorities = {
  "used-in": 0,
  "term-dependency": 0,
  "compiler-reference": 0,
  discusses: 1,
  "formal-statement": 1,
  "cites-result": 2,
  "named-input": 2,
  "uses-method": 2,
  "formal-anchor": 3,
  "formalizes-method": 3,
  "published-in": 3,
  "documented-in": 3,
  "declared-in": 3,
  "maps-to": 4,
  note: 5,
  cites: 6,
  attributed: 7,
  imports: 8,
};
function edgeGroup(e) {
  if (e.relation === "imports")
    return e.from === starId ? "outImports" : "inImports";
  if (isCall(e)) return "callEdges";
  if (
    ["formal-statement", "formal-anchor", "formalizes-method", "uses-method", "maps-to", "declared-in"].includes(
      e.relation,
    )
  )
    return "formalEdges";
  return "otherEdges";
}
function chooseLens(id, preferred) {
  const groups = new Set((adj.get(id) || []).map(lensOf));
  if (groups.has(preferred) || (preferred === "all" && groups.size > 1)) return preferred;
  const kind = nodes.get(id)?.kind;
  const order = ["lean", "external", "declaration"].includes(kind)
    ? ["lean", "modules", "paper", "note"]
    : (kind === "reference" && id !== "ref:zhang-note") ||
        id.startsWith("result:")
      ? ["paper", "note", "lean", "modules"]
      : ["note", "lean", "paper", "modules"];
  return order.find((k) => groups.has(k)) || "all";
}
const layerEdges = () =>
  (adj.get(starId) || []).filter((e) => lens === "all" || lensOf(e) === lens);
const filteredEdges = () =>
  layerEdges().filter(
    (e) => relationFilter === "allEdges" || edgeGroup(e) === relationFilter,
  ).sort((a, b) => sectionOrder.indexOf(sourceSection(a)) - sectionOrder.indexOf(sourceSection(b)));
function mapStart() {
  return new URLSearchParams({lang,step:steps[0].id,view:"overview"});
}
// A shared deep link can have no previous atlas entry. Give it a logical
// parent without sending the reader back to an unrelated website.
function parentView() {
  const p = new URLSearchParams(location.search);
  if (edgeSelection) {
    p.delete("edgeFrom"); p.delete("edgeTo"); p.delete("edgeRel"); return p;
  }
  if (mode==="sources" && starId!==stepId) {
    for (const key of ["star","rel","page","lens","via"]) p.delete(key);
    return p;
  }
  if (mode==="sources") {
    for (const key of ["map","star","lens","rel","page","via"]) p.delete(key);
    return p;
  }
  const order=nodes.get(stepId).order;
  if (returns.length) {
    p.set("step",returns.at(-1)); p.delete("return");
    if (returns.length>1) p.set("return",returns.slice(0,-1).join(","));
    return p;
  }
  if(order>1) return new URLSearchParams({lang,step:steps[order-2].id,view:layout});
  return layout==="overview"?null:mapStart();
}
function navigateToView(params,replace) {
  const depth=(history.state?.atlasDepth||0)+(replace?0:1);
  history[replace?"replaceState":"pushState"]({atlasDepth:depth},"","?"+params);
  loadState(); render(true);
}
function compass() {
  const parent = mode === "sources" ? nodes.get(trail.at(-2)?.id) : null;
  $("travel-back").textContent = parent
    ? say("← 上一层", "← Up one level")
    : mode === "sources" ? say("← 返回证明", "← Back to proof") : say("← 上一步", "← Back");
  $("travel-back").title = parent ? say("返回 ", "Return to ") + short(parent) : "";
  $("travel-back").disabled=!(history.state?.atlasDepth>0 || parentView());
  $("travel-start").textContent=say("全图起点","Map start");
  $("travel-start").href="?"+mapStart();
  const step = nodes.get(stepId),
    ch = chapters[chapterOf(step)];
  $("place-label").textContent =
    mode === "sources"
      ? say("证明起点", "Proof step")
      : tr(ch.title);
  $("place-title").textContent =
    num(step.order) + " / " + steps.length + " · " + short(step);
  $("place-title").title = tr(ch.title) + " · " + label(step);
  const readingLocation = $("source-location");
  readingLocation.hidden = mode !== "sources" || starId === stepId;
  if (!readingLocation.hidden) {
    const current = nodes.get(starId);
    readingLocation.innerHTML = `<span>${say("在读", "Reading")}</span><strong title="${escape(label(current))}">${escape(short(current))}</strong>
      <details><summary>${say("来源路径", "Source path")} · ${trail.length - 1}</summary>
        <ol>${trail.map(({ id }) => `<li${id === starId ? ' aria-current="location"' : ""}>${escape(short(nodes.get(id)))}</li>`).join("")}</ol>
      </details>`;
  }
  $("resume-rail").hidden = mode !== "dependencies" || !returns.length;
  if (!$("resume-rail").hidden) {
    const last = nodes.get(returns.at(-1));
    $("resume-rail").innerHTML =
      `<button data-star="${escape(last.id)}" data-mode="dependencies">← ${escape(say("回到第 " + last.order + " 步", "Back to step " + last.order))} · ${escape(short(last))}</button>`;
  }
  for (const control of $("journey-controls").querySelectorAll("[data-layout]"))
    control.setAttribute("aria-pressed", mode === "dependencies" && control.dataset.layout === layout);
  $("sources").setAttribute("aria-pressed", mode === "sources");
  const sourceRoute = $("source-route");
  sourceRoute.hidden = mode !== "sources" || starId !== stepId;
  if (!sourceRoute.hidden) {
    const inputs = routeEdges(stepId);
    sourceRoute.innerHTML = `<strong>${say("证明路线的直接前提", "Direct inputs from the proof map")}</strong>` +
      (inputs.length ? inputs.map((edge) => {
        const input = nodes.get(edge.from);
        return `<button data-star="${escape(input.id)}" data-mode="dependencies" data-input title="${escape(explainEdge(edge))}">${num(input.order)} · ${escape(short(input))} ↖</button>`;
      }).join("") : `<span>${say("证明从这里开始", "This is the start of the proof")}</span>`);
  }
  $("lens-bar").hidden = mode !== "sources";
  if (mode === "sources") {
    const counts = new Map();
    const available = adj.get(starId) || [];
    for (const e of available)
      counts.set(lensOf(e), (counts.get(lensOf(e)) || 0) + 1);
    $("lens-options").setAttribute(
      "aria-label",
      say("当前节点的证据类型", "Evidence for this node"),
    );
    $("lens-options").innerHTML = Object.entries(lenses)
      .filter(([id]) => counts.has(id) || (id === "all" && counts.size > 1))
      .map(
        ([id, txt]) =>
          `<button data-lens="${id}" aria-pressed="${lens === id}">${escape(tr(txt))} <small>${counts.get(id) || available.length}</small></button>`,
      )
      .join("");
    $("lens-help").textContent = available.length ? tr(lensHints[lens]) : "";
    $("lens-bar").hidden = !available.length;
  }
  syncNavigationOffsets();
}
function portraitPlot() {
  const plot = $("universe");
  return plot.clientWidth < 540;
}
function nearbyModel() {
  const incoming = routeEdges(stepId);
  const outgoing = returns.length ? [] : routeEdges(stepId, true);
  const parents = incoming.map((e) => e.from),
    children = outgoing.map((e) => e.to);
  const portrait = portraitPlot();
  const objects = [],
    guides = [];
  for (const [col, row] of [parents, [stepId], children].entries()) {
    if (!row.length) continue;
    const x = [215, 520, 825][col],
      y = [104, 252, 395][col];
    const heading = [
      say("前置结论", "Inputs"),
      say("当前步骤", "Current step"),
      say("后续推导", "Next steps"),
    ][col];
    guides.push({
      x: portrait ? 520 : x,
      y: portrait ? y - 46 : 75,
      text: heading + (row.length > 1 ? " · " + row.length : ""),
    });
    row.forEach((id, i) => {
      const s = nodes.get(id),
        offset = i - (row.length - 1) / 2;
      objects.push({
        id,
        x: portrait ? 520 + offset * 132 : x,
        y: portrait ? y : 252 + offset * 109,
        major: true,
        full: label(s),
        short: short(s),
        color: id === stepId ? activeColor : proofColor,
      });
    });
  }
  return { objects, edges: [...incoming, ...outgoing], total: 1, guides };
}
function model() {
  if (mode === "dependencies") {
    if (layout === "follow") return nearbyModel();
    const upstream = new Set();
    if (ancestry || returns.length) {
      upstream.add(starId);
      for (const s of steps.toReversed())
        if (upstream.has(s.id))
          for (const e of feedEdges) if (e.to === s.id) upstream.add(e.from);
    }
    const portrait = portraitPlot();
    const adjacent = new Set([...routeEdges(stepId), ...routeEdges(stepId, true)]
      .map((edge) => other(edge, stepId)));
    const objects = steps.map((s) => {
      const [x, y] = (portrait ? portraitPositions : positions)[s.order - 1];
      return {
        id: s.id,
        x,
        y,
        short: short(s),
        full: label(s),
        color: s.id === starId ? activeColor : proofColor,
        major: portrait || major.has(s.order) || adjacent.has(s.id),
        num: num(s.order),
        above: !portrait && [9, 16, 18].includes(s.order),
      };
    });
    return { objects, edges: feedEdges, total: 1, upstream, frame: portrait ? portraitFrame : undefined };
  }
  const hub = nodes.get(starId),
    list = filteredEdges();
  const total = Math.max(1, Math.ceil(list.length / pageSize));
  page = Math.min(page, total - 1);
  const edges = list.slice(page * pageSize, (page + 1) * pageSize);
  const narrow = $("map").clientWidth < 540;
  const objects = [
    {
      id: hub.id,
      x: 520,
      y: 252,
      color: activeColor,
      major: true,
      full: label(hub),
      short: short(hub),
    },
  ];
  const neighbours = [...new Set(edges.map((e) => other(e, hub.id)))];
  neighbours.forEach((id, i) => {
    const n = nodes.get(id);
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / neighbours.length;
    const x = 520 + Math.cos(angle) * (narrow ? 146 : 320),
      y = 252 + Math.sin(angle) * (narrow ? 178 : 154);
    objects.push({
      id: n.id,
      x,
      y,
      color: n.id === "ref:zhang-note" ? colors.note : colors[n.kind],
      major: true,
      full: label(n),
      short: short(n),
      visited: alreadyOnPath(n.id),
      above: Math.sin(angle) < -0.4,
    });
  });
  return { objects, edges, total };
}
function draw(reset = false) {
  $("map").dataset.view = mode === "sources" ? "sources" : layout;
  const scene = model();
  chart.render({
    ...scene,
    source: mode === "sources",
    focus: starId,
    reset,
    selectedEdge: edgeSelection,
  });
  $("pager").hidden = scene.total < 2;
  $("page-num").textContent = page + 1 + " / " + scene.total;
  $("page-prev").disabled = !page;
  $("page-next").disabled = page + 1 >= scene.total;
  $("legend").innerHTML =
    mode === "dependencies"
      ? `<span>${t(matchMedia("(pointer: coarse)").matches ? "touchHint" : "hint")}</span>`
      : `<span><i class="evidence-sample"></i>${say("来源与材料关系", "Evidence and source links")}</span>` + [
          [colors.step, "step"],
          [colors.result, "resultLegend"],
          [colors.method, "method"],
          [colors.note, "note"],
          [colors.reference, "paperLegend"],
          [colors.lean, "leanLegend"],
        ]
          .filter(([c]) => scene.objects.slice(1).some((o) => o.color === c))
          .map(([c, k]) => `<span><i style="--c:${c}"></i>${t(k)}</span>`)
          .join("");
}
function render(reset = false) {
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = t("title");
  document
    .querySelectorAll("[data-word]")
    .forEach((el) => (el.textContent = t(el.dataset.word)));
  document.querySelectorAll("[data-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.label));
    if (el.tagName === "BUTTON") el.title = t(el.dataset.label);
  });
  $("lang").textContent = lang === "en" ? "中文" : "EN";
  $("lang").setAttribute(
    "aria-label",
    lang === "en" ? "切换中文" : "Switch to English",
  );
  compass();
  stepGuide();
  const groups = new Map();
  if (mode === "sources")
    for (const e of layerEdges())
      groups.set(edgeGroup(e), (groups.get(edgeGroup(e)) || 0) + 1);
  $("relations").hidden =
    groups.size <= 1 || !["lean", "modules", "all"].includes(lens);
  if (groups.size > 1) {
    $("relations").innerHTML = ["allEdges", ...groups.keys()]
      .map(
        (k) =>
          `<option value="${k}">${t(k)} · ${groups.get(k) || layerEdges().length}</option>`,
      )
      .join("");
    $("relations").value = relationFilter;
  }
  $("ancestry").hidden =
    mode === "sources" || layout === "follow" || returns.length > 0 || nodes.get(stepId).order === 1;
  $("ancestry").textContent =
    lang === "zh" ? "追溯全部前置" : "Trace prerequisites";
  $("ancestry").setAttribute("aria-pressed", ancestry);
  $("map").dataset.nebula=nebula;
  $("map").classList.toggle("source-view", mode === "sources");
  $("nebula").value=nebula;
  $("reader-nav").href = reader("route");
  $("library").href = reader("library");
  $("credit").href = reader("audit");
  $("credit").textContent = t("credit");
  $("home").href = "?"+mapStart();
  $("check-log").href = reader("audit");
  $("check-log").textContent =
    lang === "zh" ? "Lean 核验记录 ↗" : "Lean verification ↗";
  $("step-count").textContent =
    lang === "en"
      ? steps.length + " proof steps"
      : steps.length + " 个证明步骤";
  $("course").innerHTML = chapters
    .map(
      (ch, i) =>
        `<button data-chapter="${ch.start}" aria-pressed="${chapterOf(nodes.get(stepId)) === i}"><span class="glyph" aria-hidden="true">${escape(ch.glyph)}</span><span><b>${escape(tr(ch.title))}</b><small>${num(stepsByChapter[i])}–${num((stepsByChapter[i + 1] || steps.length + 1) - 1)}</small></span></button>`,
    )
    .join("");
  $("phrase").placeholder = t("searchTip");
  $("finder").setAttribute("aria-label", t("search"));
  draw(reset);
  inspector();
}
function results() {
  const clean = (s) =>
    String(s)
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  const tokens = clean($("phrase").value.trim()).split(/\s+/);
  visibleSearch = searchable
    .filter((n) => {
      const hay = clean(
        [
          label(n),
          short(n),
          field(n.title),
          n.tag,
          n.name,
          n.declaration,
          n.kind === "result" ? resultName(n) : "",
          n.kind === "result" ? field(nodes.get(n.work)?.title) : "",
          n.id,
        ].join(" "),
      );
      return tokens.every((q) => hay.includes(q));
    })
    .slice(0, 40);
  $("matches").innerHTML = visibleSearch.length
    ? visibleSearch
        .map(
          (n) =>
            `<button data-find="${escape(n.id)}"><small>${escape(t(nodeClass(n)))}</small><span>${escape(label(n))}</span></button>`,
        )
        .join("")
    : `<p>${t("empty")}</p>`;
}
function openSearch() {
  if ($("finder").open) return;
  $("phrase").value = "";
  results();
  $("finder").showModal();
  $("phrase").focus();
}
function selectSearch(id) {
  if (!id) return;
  $("finder").close();
  if (!isStep(id)) trail = [{ id: stepId }];
  go(id, isStep(id) ? "dependencies" : "sources", { reset: true });
}
try {
  const response = await fetch("./graph.json");
  if (!response.ok) throw Error("HTTP " + response.status);
  graph = await response.json();
  nodes = new Map(graph.nodes.map((n) => [n.id, n]));
  steps = graph.nodes
    .filter((n) => n.kind === "step")
    .sort((a, b) => a.order - b.order);
  stepsByChapter = chapters.map((c) => nodes.get(c.start).order);
  feedEdges = graph.edges.filter((e) => e.relation === "feeds");
  sourceEdges = graph.edges.filter((e) =>
    Object.hasOwn(priorities, e.relation),
  );
  adj = new Map();
  for (const e of sourceEdges)
    for (const id of [e.from, e.to]) {
      if (!adj.has(id)) adj.set(id, []);
      adj.get(id).push(e);
    }
  for (const arr of adj.values())
    arr.sort((a, b) => priorities[a.relation] - priorities[b.relation]);
  searchable = [
    ...steps,
    ...graph.nodes.filter((n) =>
      ["result", "method", "declaration"].includes(n.kind),
    ),
    ...graph.nodes.filter((n) =>
      ["reference", "lean", "external"].includes(n.kind),
    ),
  ];
  loadState();
  chart = createChart({
    root: $("universe"),
    stars: $("stars"),
    lines: $("lines"),
    onZoom: (s) => {
      $("zoom").textContent = Math.round(s * 100) + "%";
    },
    onResize: () => draw(),
    onStar: inspectSourceNode,
    onOpen: openStar,
    onEdge: selectEdge,
  });
  for (const e of [...feedEdges, ...sourceEdges])
    Object.defineProperties(e, {
      label: {
        get: () =>
          short(nodes.get(e.from)) +
          " → " +
          short(nodes.get(e.to)) +
          " · " +
          edgeName(e),
      },
      caption: { get: () => edgeName(e) },
    });
  render(true);
  const navigationObserver = new ResizeObserver(syncNavigationOffsets);
  navigationObserver.observe(compassBar);
  navigationObserver.observe(chartTravel);
  $("return-map").onclick = (e) => {
    e.preventDefault();
    chartToolbar.scrollIntoView({ block: "start" });
    $("map").focus({ preventScroll: true });
  };
  $("sources").onclick = () => {
    if (mode !== "sources") go(stepId, "sources", { reset: true });
  };
  $("lang").onclick = () => {
    lang = lang === "zh" ? "en" : "zh";
    save(true);
    render();
  };
  $("in").onclick = () => chart.zoom(1.3);
  $("out").onclick = () => chart.zoom(1 / 1.3);
  $("fit").onclick = chart.fit;
  $("ancestry").onclick = () => {
    ancestry = !ancestry;
    edgeSelection = null;
    save();
    render();
  };
  $("relations").onchange = () => {
    relationFilter = $("relations").value;
    page = 0;
    edgeSelection = null;
    save();
    render();
  };
  $("nebula").onchange = () => {
    nebula=$("nebula").value;
    try {
      localStorage.setItem("riemann-atlas-nebula", nebula);
    } catch {}
    $("map").dataset.nebula=nebula;
  };
  for (const [id, delta] of [
    ["page-prev", -1],
    ["page-next", 1],
  ])
    $(id).onclick = () => {
      page += delta;
      edgeSelection = null;
      save();
      render();
    };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const fromReading = b.closest(".reading-column");
    if (b.hasAttribute("data-source-neighbour")) {
      inspectSourceNode(b.dataset.star, filteredEdges()[Number(b.dataset.sourceNeighbour)]);
      return;
    }
    if (b.dataset.star) go(b.dataset.star, b.dataset.mode || mode, {
      traceInput: b.hasAttribute("data-input"),
      via: b.dataset.via && (adj.get(starId) || []).find((edge) => edgeKey(edge) === b.dataset.via),
    });
    if (b.dataset.chapter) go(b.dataset.chapter, "dependencies", { reset: true });
    if (b.dataset.layout && (mode === "sources" || layout !== b.dataset.layout)) {
      layout = b.dataset.layout;
      go(stepId, "dependencies", { reset: true });
    }
    if (b.dataset.entry) go(stepId, "sources", { reset: true, requestedLens: b.dataset.entry });
    if (b.dataset.lens) {
      lens = b.dataset.lens;
      relationFilter = "allEdges";
      edgeSelection = null;
      page = 0;
      save();
      render(true);
      $("lens-options")
        .querySelector('[aria-pressed="true"]')
        ?.focus({ preventScroll: true });
    }
    if (b.dataset.walk) {
      const n = steps[nodes.get(stepId).order - 1 + Number(b.dataset.walk)];
      if (n) go(n.id);
    }
    if (b.dataset.find) selectSearch(b.dataset.find);
    if (b.dataset.wire !== undefined) {
      const all =
        mode === "sources"
          ? filteredEdges()
          : feedEdges.filter((e) => e.from === starId || e.to === starId);
      const index = Number(b.dataset.wire);
      selectEdge(all[index]);
      return;
    }
    if (b.id === "dismiss") {
      edgeSelection = null;
      save();
      render();
    }
    if ((fromReading || e.detail === 0) &&
        (b.dataset.star || b.dataset.entry || b.dataset.chapter || b.dataset.wire !== undefined || b.id === "dismiss"))
      focusReading();
  });
  $("travel-back").onclick=()=>{
    if (mode === "sources") {
      const parent = trail.at(-2);
      if (parent) go(parent.id, "sources", { replace: true });
      else go(stepId, "dependencies", { reset: true, replace: true });
      focusReading();
      return;
    }
    if(history.state?.atlasDepth>0) history.back();
    else { const parent=parentView(); if(parent) navigateToView(parent,true); }
  };
  $("travel-start").onclick=e=>{
    if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const start=mapStart();
    if (location.search === "?" + start) chart.fit();
    else navigateToView(start, false);
    chartToolbar.scrollIntoView({ block: "start" });
  };
  $("find").onclick = openSearch;
  $("close").onclick = () => $("finder").close();
  $("phrase").oninput = results;
  $("phrase").onkeydown = (e) => {
    if (e.key === "Enter") selectSearch(visibleSearch[0]?.id);
    if (e.key === "ArrowDown") $("matches").querySelector("button")?.focus();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !$("finder").open && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      openSearch();
    }
  });
  window.addEventListener("popstate", () => {
    loadState();
    render(true);
  });
} catch (error) {
  console.error(error);
  $("inspector").innerHTML =
    '<p>星图载入失败 · Unable to load the atlas.</p><a href="./reader.html">阅读室 / Reading room ↗</a>';
}
