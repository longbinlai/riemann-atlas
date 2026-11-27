// These are explanations of the guide and of Zhang's numbered statements.
// Step IDs follow the atlas. Note IDs follow the numbering in the supplied v2.
export const stepReadings = {
  scope: [
    "先把目标缩小一半。在临界带内，函数方程把左半边的零点送到右半边。因此只要对每个 Dirichlet 特征排除右半边的零点，就能得到临界线结论。取模数 1 就回到 ζ 函数。",
    "The functional equation sends a zero in the left half of the strip to one in the right half for the dual character. It is therefore enough to rule out right-hand zeros for every Dirichlet character. Modulus 1 includes the zeta function."
  ],
  "prime-signal": [
    "怎样从素数看到一个复零点？把 L 函数的对数导数展开，每个素数幂都会贡献一项。在这些项的加权和里扣除可算出的主项，留下的误差仍保留零点的信息。",
    "How could prime numbers reveal a complex zero? Expand the logarithmic derivative of the L-function. Each prime power contributes a term. Subtract the predictable part of their weighted sum and the remaining error still carries information about the zeros."
  ],
  "period-strategy": [
    "现在需要给素数误差找一个上限。证明构造一组自守形式，用两种方法估量它们张成的格的体积。如果素数误差太大，一边算出的体积上界就会低于另一边给出的下界。",
    "We need an upper bound for the prime error. The proof constructs a family of automorphic forms and measures the volume of its lattice in two ways. An excessive prime error would push the upper estimate below the lower one."
  ],
  frobenius: [
    "不同素数在选定数域中的分裂方式不同。Frobenius 记录这种差异，特征的加权和筛出需要的素数幂。这样，局部整除性的计数就能写进前面要估计的素数和。",
    "Primes split in different ways in the chosen number field. Frobenius records this behaviour, and a weighted sum of characters picks out the prime powers wanted here. Local divisibility counts can then enter the prime sum we want to bound."
  ],
  normalize: [
    "素数和里有一大块来自已知的平均行为。先算出它，再按各项自己的截断位置扣除它，才看得出剩余波动有多大。笔记的命题 3.1 给出这一步的精确等式。",
    "Much of the prime sum comes from its predictable average behaviour. Compute that part and subtract it at each term’s own cutoff. The remaining fluctuation is the quantity to estimate. Proposition 3.1 gives the identity in Zhang’s note."
  ],
  characters: [
    "一次筛选可能留下几个特征，或留下同一误差在不同尺度的值。精简 Lean 证明把目标尺度 x 的误差单独移到一边，另外两项留在更大的尺度 x₁，稍后用素数定理控制。",
    "A filter can leave several characters or the same error measured at different scales. The condensed Lean proof isolates the error at the target scale x and leaves two terms at a larger scale x₁. The prime number theorem will control those two."
  ],
  theta: [
    "要给格的体积估上界，先要造出长度小的整向量。连续做 theta 提升会积累可证明的整除因子。有了这些因子，就能在保持整性的同时缩小向量的复范数。",
    "An upper bound for lattice volume needs short integral vectors. Repeated theta lifts accumulate divisibility factors. Dividing these out keeps the vectors integral while reducing their complex norms."
  ],
  galois: [
    "两个 Hecke 本征系统可能在某个素数处同余，难以从整格中分开。把它们的本征值与 Galois 表示的 Frobenius 数据对照，就能用 Galois 方法研究这种同余。精简 Lean 证明使用的是其中所需的相容性。",
    "Two systems of Hecke eigenvalues can agree modulo a prime, making their eigenspaces hard to separate integrally. Matching the eigenvalues with Frobenius data of Galois representations makes those congruences accessible. The condensed Lean proof uses the compatibility needed for this comparison."
  ],
  lattices: [
    "一个向量在复数意义下很短，仍可能需要乘上很大的数才能清除分母。格的体积和指标同时记录这两种代价，让后面估出的上界和下界能够比较。",
    "A vector can be short over the complex numbers yet require a large multiplier to clear its denominators. Lattice volumes and indices keep track of both effects so the eventual upper and lower bounds measure comparable quantities."
  ],
  spanning: [
    "有很多短向量还不够，它们可能都指向同一个方向。这里估计它们的像在整个空间中有多分散，从中挑出足够多的独立向量。最后比较体积时，丢掉的方向也有数量上界。",
    "Many short vectors might all point in the same direction. This step measures how widely their images spread, then selects enough independent vectors. The volume comparison can now account for the number of directions it misses."
  ],
  projection: [
    "要单独研究一个本征空间，就得把向量投影过去。整向量投影后可能带分母。找一个整算子，使它等于这个投影乘上标量 a，就知道乘以 a 足以清分母，并能估计这一步损失了多少整性。",
    "To isolate an eigenspace, project the vectors onto it. An integral vector can acquire a denominator under projection. Find an integral operator equal to a scalar a times that projection. Multiplying by a then clears the denominators and bounds the loss of integrality."
  ],
  selmer: [
    "投影的分母和不同本征系统之间的同余有关。整格里保留着这些同余产生的扩张信息。Selmer 条件规定一个扩张在各个素数处允许怎样表现，用满足条件的类的大小来估计分母，还要计入坏素数处的修正。",
    "Projection denominators depend on congruences between eigensystems. Integral lattices retain extension data from these congruences. Selmer conditions restrict how an extension behaves at each prime. Bounding the size of the allowed classes, with corrections at bad primes, helps bound the denominators."
  ],
  fields: [
    "辅助数域必须保留目标特征，还要让同调群的大小可控。笔记在一族数域中安排参数。精简 Lean 证明在所选数据上针对各素数选择扭曲。阅读代码时要跟踪该版本自己的域和扭曲。",
    "The auxiliary field must retain the target character while allowing bounds on cohomology. Zhang’s note arranges parameters in a family of fields. The condensed Lean proof chooses twists at each prime for its chosen data. Follow the field and twists of the particular argument you are reading."
  ],
  duality: [
    "在奇素数处，复共轭把要估计的群分成两部分。对偶定理把局部看不见的类和可以另行估计的上同调群联系起来。最后还要单独算素数 2 的贡献，因为分解公式里要除以 2。",
    "At an odd prime, complex conjugation splits the group to be estimated into two parts. Duality relates classes invisible locally to cohomology groups that can be bounded by other means. The prime 2 needs its own estimate because the splitting formula divides by 2."
  ],
  exceptional: [
    "有些扭曲指标可能使同调群特别大。笔记先限定这些例外的位置，再挑选一整段尺度，让落在相关范围内的例外指标足够小。这样可以统一控制这段区间里的误差。",
    "Some twist indices can produce unusually large cohomology groups. The note locates the possible exceptions, then chooses a whole interval of scales where any relevant exceptional index is small enough. The error can then be bounded throughout the interval."
  ],
  "denominator-total": [
    "一个分母在每个素数处都有自己的指数。把各指数按该素数的对数加权后相加，就得到清分母乘数的对数大小。这个总量可以直接放进行列式估计。",
    "A denominator has a separate exponent at each prime. Multiply each exponent by the logarithm of its prime and add them. The sum measures the logarithmic size of the clearing factor, exactly what the determinant estimate needs."
  ],
  lower: [
    "短向量给出了体积的上界，现在需要知道体积最小能到哪里。周期配对把同一族形式的体积联系到局部因子和 L 值。计入清分母的代价后，得到能与上界逐项比较的下界。",
    "Short vectors give an upper bound on volume. How small could that volume actually be? Period pairings relate the same family to local factors and L-values. After accounting for denominator clearing, the lower estimate can be compared term by term with the upper one."
  ],
  cancel: [
    "同一族向量的体积已经从上下两边估过，两式里最大的项完全相同。把它消去，原本淹没在主项里的素数余量就露出来了。剩下的误差给它划定上限。",
    "The upper and lower estimates concern the same family, and their largest term is identical. Cancelling it exposes the prime remainder that the main term had obscured. The remaining error terms set an upper bound for it."
  ],
  scales: [
    "还有一个可以选择的尺度 m。笔记中的两项代价大致像 x/m 和 m，一个随 m 减少，另一个随 m 增长。在 √x 附近平衡它们，解释了平方根指数的来源。实际证明还需同时满足数域和权重的条件。",
    "There is still a scale m to choose. In the note two costs behave roughly like x/m and m. Raising m shrinks one and enlarges the other. Balancing them near √x explains the square-root exponent. The actual parameters must also meet arithmetic and weight constraints."
  ],
  bound: [
    "前面的估计终于给出零点检测所需的输入。笔记控制任意远处某些长区间上的素数和。精简 Lean 证明对每个充分大的 x 控制归一化误差 Rq(x)。两种估计各有对应的下一步判据。",
    "The estimates now give the input for detecting zeros. The note bounds a prime sum on long intervals arbitrarily far out. The condensed Lean proof bounds the normalized remainder Rq(x) at every sufficiently large x. Each bound feeds the zero criterion appropriate to its range."
  ],
  mellin: [
    "把素数误差看成尺度 x 的函数，做 Mellin 变换，就会遇到 L′/L。若 L 在某点为零，它的对数导数就在那里出现极点。因此，估计素数误差可以限制零点能出现在哪儿。",
    "View the prime error as a function of the scale x. Its Mellin transform brings in L′/L. A zero of L produces a pole of that logarithmic derivative. Bounds on the prime error can therefore restrict where zeros could lie."
  ],
  "one-sided": [
    "假设有一个零点在临界线右边。对应的极点会迫使变换增长得比已知上界更快。笔记用高阶导数集中到有界的长区间。精简 Lean 证明用适当的二次扭曲和 Landau 型准则，从最终成立的单边界得到矛盾。",
    "Suppose a zero lay to the right of the critical line. Its pole would force more growth than the prime-error bound permits. The note concentrates high derivatives on a controlled interval. The condensed Lean proof chooses a quadratic twist and applies a Landau-type criterion to its eventual upper bound."
  ],
  reflection: [
    "最后一步用到函数方程。如果临界线 Re(s) = ½ 左侧有零点，对偶特征就会在线右侧有一个零点。这与第 22 步矛盾，所以临界带内的零点只能落在这条线上。",
    "The final step uses the functional equation. A zero to the left of Re(s) = ½ would force a zero on the right for the dual character. Step 22 rules out that zero, leaving only the critical line."
  ]
};

export const noteReadings = {
  "note:1.1": [
    "这是笔记要说明的目标。对每个本原 Dirichlet 特征，实部介于 0 和 1 之间的 L 函数零点都应落在正中间的直线上。命题 2.3 解释哪一种素数和估计足以推出它。",
    "This is the target of the note. For every primitive Dirichlet character, zeros of its L-function with real part between 0 and 1 should lie on the middle line. Proposition 2.3 explains which prime-sum estimate would imply this."
  ],
  "note:1.2": [
    "无论正数 η 取多小、起点 A 选多远，都能在 A 以外找到一段 [Y, Y^(3/2)]，其上每一点都满足 𝒢ψ(x) ≤ x^(1/2+η)。命题 2.3 把这个上界作为式 (1.2) 代入，并用命题 2.1 排除临界线右侧的零点。",
    "For any positive η and however far out you start, there is an interval [Y, Y^(3/2)] on which 𝒢ψ(x) ≤ x^(1/2+η) at every point. Proposition 2.3 takes this bound as (1.2) and applies Proposition 2.1 to exclude zeros to the right of the critical line."
  ],
  "note:2.1": [
    "把一组修正素数和的实部按正权相加。若能找到任意远的长区间，使这个和在整段都不超过 Cx^ϑ，那么组内各 L 函数在 Re(s)>ϑ 处无零点，ζ 在 1 的极点单独处理。这一步把实变量的不等式变成复零点的位置限制。",
    "An upper bound Cx^ϑ on suitable long intervals arbitrarily far out for a positive combination of the real parts of corrected prime sums gives nonvanishing in Re(s)>ϑ for each associated L-function, with the pole of zeta at 1 set aside. This turns a real-variable inequality into a restriction on complex zeros."
  ],
  "note:2.2": [
    "上界只在选中的区间内可用，积分却遍及整个半轴。引理选择合适的求导次数，让积分核的大部分质量落在这段区间，并给出区间外尾项的上界。命题 2.1 正是在这里用到它。",
    "The prime-sum bound is available only on a chosen interval, while the integral runs over the whole half-line. This lemma chooses the derivative order to concentrate the integration weight inside that interval and bounds the tails. Proposition 2.1 uses that estimate."
  ],
  "note:2.3": [
    "只要每个本原特征都满足式 (1.2)，命题 2.1 便排除右侧零点。函数方程排除左侧零点，检查有限个 Euler 因子又将结论推广到非本原特征。这给出了从素数估计到 Dirichlet GRH 的最后几步。",
    "If (1.2) holds for each primitive character, Proposition 2.1 excludes right-hand zeros. The functional equation excludes left-hand ones, and checking the finite Euler factors extends the conclusion to imprimitive characters. This completes the passage from prime estimates to Dirichlet GRH."
  ],
  "note:3.1": [
    "算术构造给出的加权计数 A 有一个显式主项 M。命题把差 A−M 精确写成若干修正素数和 Gχ 在各自截断尺度上的加权和，使后面得到的计数估计可以用来约束素数误差。",
    "The arithmetic construction gives a weighted count A with an explicit main term M. The proposition writes A−M exactly as a weighted sum of corrected prime sums Gχ at their respective cutoffs. Bounds for the count can therefore constrain the prime error."
  ],
  "note:4.1": [
    "在本节的自守表示假设下，定理给出一个 ℓ 进 Galois 表示，并说明它在有限位如何对应自守表示的局部数据。这样能从 Hecke 特征值转向 Galois 同余。Zhang 说明这条证明路径只用到其中较弱的一部分。",
    "Under the section’s hypotheses on the automorphic representation, the theorem attaches an ℓ-adic Galois representation and matches its local data at finite places. This allows a move from Hecke eigenvalues to Galois congruences. Zhang notes that the argument requires only part of this compatibility."
  ],
  "note:4.2": [
    "如果只舍去少量源空间的方向，经过这些映射后，目标空间会漏掉多少方向？在本节的近等距与分布假设下，引理给出漏掉的维数上界。命题 4.3 据此估计格的平均斜率。",
    "If a few directions in the source spaces are dropped, how many target directions can the maps miss? Under the section’s assumptions on the maps and their distribution, this lemma bounds the missing dimension. Proposition 4.3 uses it to estimate the mean slope of a lattice."
  ],
  "note:4.3": [
    "笔记用平均斜率衡量格每个维度上的算术大小。从源格的斜率估计出发，结合映射的像覆盖了多少方向，命题算出允许的损失，给目标格的平均斜率定出下界。",
    "Mean slope measures the arithmetic size of a lattice per dimension. Given the source slope estimates and enough coverage by their images, the proposition subtracts an explicit loss to give a lower bound for the target’s mean slope."
  ],
  "note:5.1": [
    "若整算子在目标空间上乘以 a、在补空间上为零，它就等于投影乘以 a。因而投影产生的分母可由 a 清除，损失的长度至多为目标空间维数乘以 a 的局部赋值。",
    "An integral operator acting by a on the target space and by zero on its complement equals a times the projection. Hence a clears the projection denominators. The length lost is at most the target dimension times the local valuation of a."
  ],
  "note:5.3": [
    "按 §5.3 选好辅助素数后，命题找到整段 [Y,Y²]，使汇总各素数、各扭曲上同调贡献的量 V 在其中逐点受控。辅助素数在整段固定，所用数域的圆分层允许随 x 改变。",
    "For auxiliary primes chosen as in §5.3, the proposition finds an entire interval [Y,Y²] where the quantity V collecting cohomological contributions across primes and twists stays bounded as specified. The primes stay fixed on that interval, while the field’s cyclotomic layer may vary with x."
  ],
  "note:5.5": [
    "对给定的有限例外指标集合，可以挑出一个区间 [Y,Y²]。在整段内，凡是小到会进入计算的例外指标 j，都已经满足更强的上界 j≤x^η。这让后续估计可以同时处理整段区间。",
    "For the specified finite set of exceptional indices, choose an interval [Y,Y²]. Throughout it, every exceptional index j small enough to enter the calculation already satisfies the stronger bound j≤x^η. The later estimates can then hold across the whole interval."
  ],
  "note:6.1": [
    "固定一个 x。Z 是从组合素数和 𝒢ψ(x) 中扣掉额外特征贡献的上界后得到的量。在 §6.1 的参数范围内，引理把式 (6.1) 整理成 Z 的近平方根量级上界。命题 6.3 保证可以在所需的长区间上逐点选到这些参数。",
    "Fix x. Here Z is the combined prime sum 𝒢ψ(x) after subtracting a bound for the contribution of the additional characters. Under the parameter conditions in §6.1, the lemma turns (6.1) into a near-square-root bound for Z. Proposition 6.3 supplies those parameters at every x in the required window."
  ],
  "note:6.3": [
    "先为给定特征固定一个常数 C。对每个足够小的 ε，都能在任意远处找到长区间，使其中每个 x 都可选到满足引理 6.1 的参数。逐点使用该引理并加回其他特征的修正项，就得到命题 1.2。",
    "Fix a constant C for the chosen character. For each sufficiently small ε there are arbitrarily late long intervals where suitable parameters exist at every x. Apply Lemma 6.1 pointwise and restore the correction for the additional characters to obtain Proposition 1.2."
  ]
};
