// Source layers are determined by the recorded relation, including the work
// that actually publishes a numbered result.
export const lenses = {
  note: ["读笔记", "Read the note"],
  paper: ["查文献", "Trace literature"],
  lean: ["对照 Lean", "Check Lean"],
  modules: ["模块导入", "Module imports"],
  all: ["全部", "All"],
};
export const paperTopics = {
  "And82:Theorem-2.1": ["CM 周期", "CM periods"],
  "BZ77:Theorem-2.5": ["可容许性", "Admissibility"],
  "Car14:Theorem-1.1": ["单值算子", "Monodromy"],
  "GR13:Lemma-3.2": ["小向量估计", "Small-vector estimate"],
  "GR13:Theorem-1.1": ["绝对 Siegel 引理", "Absolute Siegel lemma"],
  "Kat04:Theorem-14.2(1)": ["Selmer 群有限性", "Selmer finiteness"],
  "Lab11:Corollary-5.3": ["弱基变换", "Weak base change"],
  "Mil07:Theorem-3.13": ["CM 互反律", "CM reciprocity"],
  "Yua08:Theorem-2.2": ["算术大性", "Arithmetic bigness"],
  "Zha95:Corollary-1.9": ["严格小截面", "Strictly small sections"],
  "Zha95:Theorem-1.4": [
    "算术 Hilbert–Samuel 公式",
    "Arithmetic Hilbert–Samuel",
  ],
  "Zha95:Theorem-5.2": ["逐次极小值", "Successive minima"],
};
export function proofReturnPath(value, step, feeds) {
  const path = [];
  for (const parent of (value || "").split(",").reverse()) {
    if (!feeds.some((edge) => edge.from === step && edge.to === parent)) break;
    path.unshift(parent);
    step = parent;
  }
  return path;
}
export function lensOf(edge) {
  switch (edge.relation) {
    case "note":
    case "discusses":
    case "used-in":
    case "named-input":
      return "note";
    case "published-in":
      return edge.to === "ref:zhang-note" ? "note" : "paper";
    case "cites":
    case "cites-result":
    case "documented-in":
    case "attributed":
      return "paper";
    case "imports":
      return "modules";
    default:
      return "lean";
  }
}
export const lensHints = {
  note: [
    "查看 Robin Zhang 笔记里的编号陈述、相互用途和原文页码。",
    "See numbered statements, how the note uses them, and where they appear.",
  ],
  paper: [
    "定位引用的作品、编号结果及出现位置。",
    "Locate the cited work, numbered result and citation passage.",
  ],
  lean: [
    "定位形式化陈述、定义及证明中的调用。",
    "Locate formal statements, definitions and uses in Lean proofs.",
  ],
  modules: [
    "查看文件导入方向，了解代码如何组织。",
    "Follow file imports to see how the code is organized.",
  ],
  all: [
    "选择一条线，查看它记录的是哪种关系。",
    "Select a line to inspect the relation it records.",
  ],
};
export function relationship(edge, a, b, lang, title) {
  const pick = (zh, en) => (lang === "zh" ? zh : en);
  const A = title(a),
    B = title(b),
    page = edge.details.find((d) => /^p\. /.test(d))?.match(/^p\. (\d+)/)?.[1];
  const at = page
    ? pick("第" + page + "页", "page " + page)
    : pick("这一节", "this section");
  switch (edge.relation) {
    case "feeds":
      return edge.details[lang === "zh" ? 0 : 1];
    case "used-in":
      return edge.details[lang === "zh" ? 1 : 2];
    case "note":
      return pick(
        "在 Robin Zhang 的笔记 §" +
          a.section +
          " 可以读到「" +
          A +
          "」对应的数学讨论。",
        "Section " +
          a.section +
          " of Robin Zhang’s note gives the discussion corresponding to “" +
          A +
          "”.",
      );
    case "discusses":
      if (edge.details.length >= 3) return pick(edge.details[1], edge.details[2]);
      return pick(
        "读「" + A + "」时，可在笔记中对照「" + B + "」的陈述和论证。",
        "When reading “" +
          A +
          "”, consult the statement and discussion of “" +
          B +
          "” in the note.",
      );
    case "named-input":
      if (edge.details.length >= 3) return pick(edge.details[1], edge.details[2]);
      return pick(
        "Robin Zhang 在" +
          at +
          "讨论「" +
          A +
          "」时使用或介绍「" +
          B +
          "」这项方法。",
        "Zhang discusses the method “" +
          B +
          "” in connection with “" +
          A +
          "” on " +
          at +
          ".",
      );
    case "uses-method":
      return pick(edge.details[0], edge.details[1]);
    case "formalizes-method":
      return pick(
        "打开「" + B + "」，查看精简版 Lean 如何陈述「" + A + "」。",
        "Open “" + B + "” to see how the condensed Lean proof states its version of “" + A + "”.",
      );
    case "cites":
      return pick(
        "笔记在讨论「" +
          A +
          "」的" +
          at +
          "列出 " +
          B +
          "。这条线定位书目引文，具体用途要看引用处的上下文。",
        "Zhang cites " +
          B +
          " on " +
          at +
          " in the discussion of “" +
          A +
          "”. This locates the citation. The surrounding passage gives its context.",
      );
    case "cites-result":
      return pick(
        "笔记在「" +
          A +
          "」的" +
          at +
          "具体指向「" +
          B +
          "」。可以从此处转到该编号结果和它的原始文献。",
        "On " +
          at +
          ", the discussion of “" +
          A +
          "” identifies “" +
          B +
          "” by number. Follow the result to its original publication.",
      );
    case "published-in":
      return pick(
        "「" +
          A +
          "」是「" +
          B +
          "」中的编号结果。沿这一方向可以找到给出原始陈述的作品。",
        "“" +
          A +
          "” is a numbered result in “" +
          B +
          "”. This direction leads to the work containing its statement.",
      );
    case "documented-in":
      return pick(
        "星图把 " +
          B +
          " 列为「" +
          A +
          "」的文献来源。沿此线可以追溯这个方法的表述或发展。",
        "The atlas records " +
          B +
          " as a source for “" +
          A +
          "”. Follow this link to trace the method in the literature.",
      );
    case "attributed":
      return pick(
        "Lean 仓库的书目表在 " +
          A +
          " 模块下登记了 " +
          B +
          "。这项归属精确到文件，单条定理的调用须另查证明。",
        "The Lean repository lists " +
          B +
          " for module " +
          A +
          ". This attribution is at file level. Individual uses can be checked in the proof.",
      );
    case "formal-anchor":
      return pick(
        "「" +
          B +
          "」是导览为「" +
          A +
          "」选取的 Lean 声明。打开定义可核对精简版在这里使用的假设和结论。",
        "“" +
          B +
          "” is the Lean declaration selected for the guide step “" +
          A +
          "”. Open it to inspect the assumptions and conclusion in the condensed edition.",
      );
    case "formal-statement":
      return pick(
        "「" +
          B +
          "」给出「" +
          A +
          "」对应的一个正式出口。其 Lean 类型写明结论适用的对象与范围。",
        "“" +
          B +
          "” is a formal exported conclusion associated with “" +
          A +
          "”. Its Lean type gives the objects and scope.",
      );
    case "maps-to":
      return pick(
        "导览将「" +
          A +
          "」对应到 " +
          B +
          " 这份源码。在这里可以查看精简版如何组织这部分数学。",
        "The guide maps “" +
          A +
          "” to the source file " +
          B +
          ". Open it to see how the condensed edition organizes this part of the mathematics.",
      );
    case "declared-in":
      return pick(
        "「" +
          A +
          "」的声明写在 " +
          B +
          " 模块内。打开定义可读到定理名和完整类型。",
        "“" +
          A +
          "” is declared inside module " +
          B +
          ". Open the definition for its name and full type.",
      );
    case "term-dependency":
      return pick(
        "「" +
          B +
          "」的证明源码直接出现了「" +
          A +
          "」的调用。沿箭头从用到的结论走向使用它的证明。",
        "The proof source for “" +
          B +
          "” directly uses “" +
          A +
          "”. The arrow goes from the input result to the proof that uses it.",
      );
    case "compiler-reference":
      return pick(
        "Lean 编译器在「" +
          B +
          "」中把这处引用解析为「" +
          A +
          "」。调用行与定义都可以打开核对。",
        "In “" +
          B +
          "”, the Lean compiler resolved this occurrence to “" +
          A +
          "”. Both the call site and the definition are linked.",
      );
    case "imports":
      return pick(
        A +
          " 文件直接导入 " +
          B +
          "，使后者的声明在前者中可用。要查某个引理是否参与证明，请沿声明调用线阅读。",
        A +
          " directly imports " +
          B +
          ", making its declarations available in that file. Declaration-use edges identify specific uses in proofs.",
      );
    default:
      throw Error("Unexplained edge " + edge.relation);
  }
}
