// The source identifier, namespace and file are kept separate because Lean allows
// qualified declarations inside a namespace and dot-notation at the call site.
export const formalNodes = [
  [
    "New.SiegelWeil.rallis_inner_product_cosetTerm",
    "Lib/SiegelWeil/RallisInner/SharpData",
    "rallis_inner_product_cosetTerm",
    "Rallis 内积公式的陪集形式",
    "Rallis inner product formula over cosets",
  ],
  [
    "New.Data.exists_hasSum_rallisTerm_inner_singleLift",
    "New/Determinant/Norms/AdjointThetaLift",
    "exists_hasSum_rallisTerm_inner_singleLift",
    "用 Rallis 公式计算单次提升的 Gram 配对",
    "Compute the Gram form of one lift with Rallis’s formula",
  ],
  [
    "New.eventually_primeRemainder_le_mul_rpow",
    "New/Reduction/OneSidedBound",
    "eventually_primeRemainder_le_mul_rpow",
    "实变量的单边素数余量界",
    "Eventual one-sided bound for real arguments",
  ],
  [
    "New.star_inequality",
    "New/Reduction/MainInequality",
    "star_inequality",
    "主不等式",
    "The main inequality",
  ],
  [
    "New.Data.totalRemainder_eq",
    "New/Reduction/PrimeSums",
    "totalRemainder_eq",
    "展开总余量",
    "Expand the total remainder",
  ],
  [
    "New.Selmer.denominatorLe_clearingBound",
    "New/Congruences/FirstOrder/DenominatorBound",
    "denominatorLe_clearingBound",
    "清分母界",
    "Bound for clearing denominators",
  ],
  [
    "New.Selmer.exists_mFoldTwist_hasDivisibleSelmerLengthLe",
    "New/Congruences/Selmer/TwistingTheorem",
    "exists_mFoldTwist_hasDivisibleSelmerLengthLe",
    "扭曲后的 Selmer 长度界",
    "A twist with bounded divisible Selmer length",
  ],
  [
    "New.Data.integral_forms_long",
    "New/Determinant/Twist/LongForms",
    "integral_forms_long",
    "整形式的行列式下界",
    "Determinant lower bound for integral forms",
  ],
  [
    "New.LFunction_ne_zero_of_primeRemainder_le",
    "New/Reduction/Zeros/Criterion",
    "New.LFunction_ne_zero_of_primeRemainder_le",
    "从素数余量界排除零点",
    "Nonvanishing from a prime-remainder bound",
  ],
  [
    "New.grh",
    "New/Reduction/OneSidedBound",
    "grh",
    "右半平面无零点",
    "Nonvanishing in the right half-plane",
  ],
  [
    "New.zeros_on_line",
    "New/Main",
    "New.zeros_on_line",
    "Dirichlet 零点反射",
    "Reflection for Dirichlet zeros",
  ],
  [
    "New.zeta_zeros_on_line",
    "New/Main",
    "New.zeta_zeros_on_line",
    "ζ 零点反射",
    "Reflection for zeta zeros",
  ],
  [
    "New.eventually_exists_data",
    "New/Reduction/Data/Existence",
    "eventually_exists_data",
    "在充分大尺度上构造参数",
    "Construct parameters at sufficiently large scales",
  ],
  [
    "New.eventually_primeRemainder_natCast_le",
    "New/Reduction/OneSidedBound",
    "eventually_primeRemainder_natCast_le",
    "整数点上的余量界",
    "Bound the remainder at integer arguments",
  ],
  [
    "DirichletLZerosOnLine",
    "Statements",
    "DirichletLZerosOnLine",
    "临界带零点陈述的定义",
    "Definition of the critical-strip statement",
  ],
  [
    "New.Data.isSpread_goodPoincare",
    "New/Spanning/SecondMoment/SpanningTheorem",
    "isSpread_goodPoincare",
    "Poincaré 形式的分布界",
    "Spread of the good Poincaré forms",
  ],
  [
    "New.Data.enough_forms",
    "New/Reduction/ShortAndEnough",
    "enough_forms",
    "足够多的独立形式",
    "Enough independent forms",
  ],
  [
    "New.Data.seesaw_identity",
    "New/UpperBound/Seesaw/SeesawIdentity",
    "seesaw_identity",
    "Seesaw 恒等式",
    "Seesaw identity",
  ],
  [
    "New.Data.span_short_integralRamified_eq_top",
    "New/Reduction/ShortAndEnough",
    "span_short_integralRamified_eq_top",
    "短整形式张成全空间",
    "Short integral forms span",
  ],
  [
    "New.Data.primeRemainder_le",
    "New/Reduction/OneSidedBound",
    "Data.primeRemainder_le",
    "分离辅助余量",
    "Separate auxiliary remainders",
  ],
  [
    "New.eventually_exists_data_scales",
    "New/Reduction/OneSidedBound",
    "eventually_exists_data_scales",
    "控制所构造参数的尺度",
    "Bound the constructed parameter scales",
  ],
  [
    "New.eventually_abs_primeRemainder_exp_le",
    "New/Reduction/OneSidedBound",
    "eventually_abs_primeRemainder_exp_le",
    "压低辅助尺度误差",
    "Suppress the auxiliary-scale errors",
  ],
  [
    "New.IsPolar.landau",
    "Lib/Analytic/Landau",
    "IsPolar.landau",
    "Landau 型单边准则",
    "Landau-type one-sided criterion",
  ],
  [
    "New.exists_entireL_quadTwist_ne_zero",
    "Lib/Analytic/QuadraticTwist",
    "exists_entireL_quadTwist_ne_zero",
    "选取无零点的二次扭曲",
    "Choose a zero-free quadratic twist",
  ],
  [
    "New.isPolar_primeRemainder",
    "New/Reduction/Zeros/PrimeError",
    "isPolar_primeRemainder",
    "素数余量变换的极点",
    "Poles of the prime-remainder transform",
  ],
  [
    "New.Data.exists_le_finrank_iSup_range_normalizedPoincare",
    "New/Reduction/ShortAndEnough",
    "exists_le_finrank_iSup_range_normalizedPoincare",
    "选取足够张成的平移",
    "Choose translates with sufficient span",
  ],
];

// Every pair must occur in the consumer's proof body in the pinned source.
// The build records the line of the actual use, separate from the declaration.
export const calls = [
  ["New.SiegelWeil.rallis_inner_product_cosetTerm", "New.Data.exists_hasSum_rallisTerm_inner_singleLift"],
  [
    "New.Data.isSpread_goodPoincare",
    "New.Data.exists_le_finrank_iSup_range_normalizedPoincare",
  ],
  [
    "New.Data.exists_le_finrank_iSup_range_normalizedPoincare",
    "New.Data.enough_forms",
  ],
  ["New.Data.enough_forms", "New.star_inequality"],
  ["New.Data.integral_forms_long", "New.star_inequality"],
  ["New.star_inequality", "New.Data.primeRemainder_le"],
  ["New.Data.totalRemainder_eq", "New.Data.primeRemainder_le"],
  ["New.eventually_exists_data", "New.eventually_exists_data_scales"],
  ["New.Data.primeRemainder_le", "New.eventually_primeRemainder_natCast_le"],
  [
    "New.eventually_exists_data_scales",
    "New.eventually_primeRemainder_natCast_le",
  ],
  [
    "New.eventually_abs_primeRemainder_exp_le",
    "New.eventually_primeRemainder_natCast_le",
  ],
  [
    "New.eventually_primeRemainder_natCast_le",
    "New.eventually_primeRemainder_le_mul_rpow",
  ],
  ["New.isPolar_primeRemainder", "New.LFunction_ne_zero_of_primeRemainder_le"],
  ["New.IsPolar.landau", "New.LFunction_ne_zero_of_primeRemainder_le"],
  [
    "New.exists_entireL_quadTwist_ne_zero",
    "New.LFunction_ne_zero_of_primeRemainder_le",
  ],
  ["New.eventually_primeRemainder_le_mul_rpow", "New.grh"],
  ["New.LFunction_ne_zero_of_primeRemainder_le", "New.grh"],
  ["New.grh", "riemannHypothesis"],
  ["New.zeta_zeros_on_line", "riemannHypothesis"],
  ["New.grh", "LFunction_ne_zero_of_half_lt_re"],
  ["New.grh", "LFunction_eq_zero_re"],
  ["New.zeros_on_line", "LFunction_eq_zero_re"],
  ["riemannHypothesis", "riemannZeta_eq_zero_re"],
  ["LFunction_eq_zero_re", "LFunction_eq_zero_re_of_isPrimitive"],
];

export function addFormalEvidence({
  put,
  edge,
  anchor,
  sources,
  nodes,
  exportsWithAnchors,
  blob,
}) {
  const records = new Map();
  for (const [decl, name, spelling, zh, en] of formalNodes) {
    const loc = anchor(name, spelling);
    records.set(decl, loc);
    put("decl:" + decl, "declaration", {
      ...loc,
      declaration: decl,
      title: { zh, en },
    });
    edge("decl:" + decl, "lean:" + name, "declared-in");
  }
  for (const item of exportsWithAnchors) records.set(item.declaration, item);
  edge("method:rallis", "decl:New.SiegelWeil.rallis_inner_product_cosetTerm", "formalizes-method");
  edge("lower", "method:rallis", "uses-method",
    "范数估计分支在 Lean 中调用 Rallis 型公式，计算单次提升的 Gram 配对。这个局部计算用于提升链的范数估计。");
  edge("lower", "method:rallis", "uses-method",
    "The norm-estimate branch calls a Rallis-type formula in Lean to compute the Gram form of a single lift. This local calculation is used in estimating the norm of the lift chain.");
  for (const step of [...nodes.values()].filter((n) => n.kind === "step")) {
    for (const a of step.lean.filter((a) => a.declaration)) {
      const entry = [...records].find(([, r]) => r.url === a.url);
      if (!entry) throw Error("Unmapped Lean declaration " + a.url);
      if (
        step.id === "reflection" &&
        exportsWithAnchors.some((item) => item.url === a.url)
      )
        continue;
      edge(step.id, "decl:" + entry[0], "formal-anchor");
    }
  }
  for (const [from, to] of calls) {
    const consumer = records.get(to);
    const start = Number(consumer.url.split("#L")[1]);
    const lines = sources.get(consumer.name).split("\n");
    const ident = from.split(".").pop();
    const token = new RegExp("(?<![\\w'])" + ident + "(?![\\w'])");
    let found = 0,
      inProof = false;
    for (let i = start - 1; i < lines.length; i++) {
      if (
        i >= start &&
        /^(?:\/[-!]\*?|(?:private |protected )?(?:theorem|lemma|def|abbrev) |end\b)/.test(
          lines[i],
        )
      )
        break;
      let code = lines[i].split("--")[0];
      if (!inProof) {
        const idx = code.indexOf(":=");
        if (idx < 0) continue;
        inProof = true;
        code = code.slice(idx + 2);
      }
      if (token.test(code)) {
        found = i + 1;
        break;
      }
    }
    if (!found)
      throw Error("Missing direct proof reference " + from + " → " + to);
    edge(
      "decl:" + from,
      "decl:" + to,
      "term-dependency",
      blob("src/" + consumer.name + ".lean", found),
    );
  }
}
