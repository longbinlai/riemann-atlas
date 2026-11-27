// Each locator below is checked against the cited passage of Zhang v2 at build time.
export const explicitInputs = [
  ["2.2", "2.1", 18, "区间外的积分由引理 2.2 控制，使变换的高阶导数能够检测极点。", "Lemma 2.2 controls the integral outside the window so high derivatives of the transform can detect poles."],
  ["2.1", "2.3", 19, "把区间上的素数和界代入命题 2.1，排除实部大于二分之一的零点。", "Proposition 2.1 turns the window estimate into nonvanishing to the right of one half."],
  ["4.2", "4.3", 45, "引理控制像空间的余维，命题再将这个比例转化为平均斜率下界。", "The lemma bounds the codimension of the images. The proposition converts that proportion into a lower bound for the mean slope."],
  ["6.3", "1.2", 70, "命题 6.3 在任意靠后的区间上实现所需的参数范围。", "Proposition 6.3 realizes the required parameters on arbitrarily late intervals."],
  ["6.1", "1.2", 70, "在选定区间逐点应用引理 6.1，得到命题 1.2 所需的平方根量级上界。", "Applying Lemma 6.1 throughout the chosen window yields the near-square-root bound required by Proposition 1.2."],
  ["1.2", "2.3", 70, "命题 1.2 给出式 (1.2) 的长区间上界。第 19 页的命题 2.3 以这个上界为假设，应用命题 2.1 排除临界线右侧的零点。第 70 页回顾了这一步。", "Proposition 1.2 supplies the long-window bound in (1.2). Proposition 2.3 on p. 19 takes that bound as a hypothesis and applies Proposition 2.1 to exclude zeros to the right of the critical line. Page 70 recaps this use.", 19],
  ["2.3", "1.1", 70, "有了长区间上界，命题 2.3 先排除右侧零点，再用函数方程排除左侧零点，得到猜想 1.1 对本原特征所陈述的结论。", "Given the long-window bound, Proposition 2.3 excludes zeros to the right and then uses the functional equation to exclude zeros to the left, yielding the conclusion stated for primitive characters in Conjecture 1.1."]
];

export const statementRoles = {
  "1.2": [
    "素数信号这一步把零点问题改写成素数和的估计问题。命题 1.2 给出要证明的长区间上界，证明该上界的步骤在后面。",
    "Prime signal recasts the zero problem as an estimate on prime sums. Proposition 1.2 states the long-window bound the argument will establish later.",
  ],
  "6.1": [
    "参数平衡这一步解释如何让各项误差接近平方根量级。引理 6.1 在固定 x 和给定参数范围下，把主不等式变成这个量级的上界。",
    "Scale balance explains how the error terms reach the square-root scale. Lemma 6.1 rearranges the main inequality into a bound at that scale for a fixed x under the stated parameter conditions.",
  ],
  "6.3": [
    "命题 6.3 给出可在长区间逐点应用引理 6.1 的参数。这样才能把单点估计拼成命题 1.2 所需的整段区间上界。",
    "Proposition 6.3 supplies the parameters to apply Lemma 6.1 point by point across a long interval. This lets the pointwise estimates yield the window bound required by Proposition 1.2.",
  ],
};

export const paperRoles = {
  And82: ["历史背景：用 Gamma 值描述一类 CM 阿贝尔簇的周期。", "Historical context for expressing periods of certain CM abelian varieties through gamma values."],
  Lab11: ["弱基变换使酉群上的自守数据可以传到一般线性群。推论含离散谱和无穷处的假设。", "Weak base change passes unitary-group data to general linear groups under discrete-spectrum and archimedean hypotheses."],
  BZ77: ["笔记在比较共轭有限处的表示时用到可容许性。", "The note invokes admissibility when comparing representations at conjugate finite places."],
  Car14: ["笔记用这个结果追溯剩余情形中对单值算子的识别。", "The note traces the identification of monodromy in the remaining cases to this result."],
  GR13: ["这两处结果给出绝对 Siegel 引理，从高度比较得到小向量。", "These two results supply an absolute Siegel lemma, producing a small vector from a height comparison."],
  Yua08: ["算术大性判据把交数信息连接到小截面的增长。", "An arithmetic bigness criterion connects intersection data to the growth of small sections."],
  Mil07: ["CM 理论用复一致化描述椭圆曲线情形的互反作用。", "The elliptic case of CM reciprocity is described through complex uniformization."],
  Kat04: ["在笔记指定的非中心临界扭曲下，这一结果给出相应扭系数 Selmer 群的有限性。", "For the noncentral critical twist specified in the note, this gives finiteness of the relevant Selmer group with torsion coefficients."],
  "Zha95:Theorem 1.4": ["算术 Hilbert–Samuel 公式把截面的渐近计数与算术交数相连。", "The arithmetic Hilbert–Samuel formula relates asymptotic section counts to arithmetic intersection numbers."],
  "Zha95:Corollary 1.9": ["正的算术自交数给出某个张量幂的非零严格小整截面。", "Positive arithmetic self-intersection yields a nonzero strictly small integral section of a tensor power."],
  "Zha95:Theorem 5.2": ["笔记指向证明中的缩放与截面取值方法，用它解释逐次极小值估计。", "The note points to the rescaling and evaluation argument in the proof to explain successive-minima estimates."]
};

export const namedInputs = [
  { id:"rallis", title:{ zh:"Rallis 内积公式", en:"Rallis inner product formula" }, papers:["Ral87","GQT14"], mentions:[["theta",30,[
    "第 30 页先把归一化周期配对变成整映射，再用 Rallis 型公式估计 theta 提升在复嵌入处的 Petersson 范数。这一步把范数估计接到特殊 L 值上。整除性另由 Taylor 系数的赋值估计给出。",
    "On p. 30, the normalized period pairing gives an integral map. A Rallis-type identity then relates the Petersson norms at complex embeddings to special L-values. The divisibility estimates come from the valuations of Taylor coefficients."
  ]]],
    role:["θ 提升的 Petersson 范数与 L 函数特殊值、局部积分相连。笔记从 Rallis 追溯到 Gan、Qiu 与 Takeda 处理的酉群情形。","The Petersson norm of a theta lift is related to special L-values and local integrals. Zhang traces the formula from Rallis to the unitary case treated by Gan, Qiu and Takeda."] },
  { id:"poitou-tate", title:{ zh:"Poitou–Tate 整体对偶", en:"Poitou–Tate global duality" }, papers:["Tat63","Poi67"], mentions:[["duality",59],["selmer",56]],
    role:["整体对偶把局部平凡的一次上同调类与二次上同调联系起来，计算群阶时还要计入局部和整体不变量。","Global duality relates locally trivial first-cohomology classes to second cohomology, with local and global invariant terms entering the order calculation."] },
  { id:"turan", title:{ zh:"Turán 幂和方法", en:"Turán’s power-sum method" }, papers:["Tur49","Tur50"], mentions:[["one-sided",17]],
    role:["笔记追溯 Turán 用幂和下界处理振荡项抵消的思路。精简 Lean 路线在这处使用单边估计和 Landau 型准则。","Zhang traces the use of power-sum lower bounds to overcome cancellation to Turán. The condensed Lean route uses one-sided bounds and a Landau-type criterion here."] }
];
