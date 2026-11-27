const line = (zh, en) => ({ zh, en });

export const proofs = {
  scope: [
    line("先固定模数 q 和 Dirichlet 特征 χ。Euler 乘积给出 Re(s)>1 的起点，解析延拓使临界带中的零点有定义。", "Fix a modulus q and a Dirichlet character χ. The Euler product gives a starting point in Re(s)>1, and analytic continuation defines zeros in the critical strip."),
    line("证明先得到较强的右侧无零点陈述。最后再用函数方程从右半边得到左半边。", "First prove the stronger right-hand nonvanishing statement. The functional equation will then handle the left half of the strip.")
  ],
  "prime-signal": [
    line("对 Euler 乘积取对数导数。每个素数 p 的几何级数给出 p、p²、p³ 等项，系数均含 log p。", "Differentiate the logarithm of the Euler product. The geometric series at p supplies p, p², p³ and higher powers, each with coefficient log p."),
    line("笔记采用权重 (x/n−1)₊，精简版使用 (1/n−1/x)₊。后一权重是前者除以 x，所以在权重和系数相同的情况下，两个误差指数相差 1。精简版还额外限制同余类并引入二次特征。", "The note uses (x/n−1)₊. The condensed edition uses (1/n−1/x)₊, which is the first weight divided by x. For equal coefficients this shifts the error exponent by one. The condensed edition also restricts the residue class and inserts a quadratic character."),
    line("ζ 在 s=1 有极点，−ζ′/ζ 在该点产生额外主项。对非主特征，修正则由 L′(1,χ)/L(1,χ) 给出。", "The pole of ζ at s=1 contributes an extra main term through −ζ′/ζ. For a nonprincipal character the correction instead uses L′(1,χ)/L(1,χ).")
  ],
  "period-strategy": [
    line("路线的目标是压低素数误差 R。令一组自守形式同时满足复大小上界和有限位的整性要求。", "The aim is to bound the prime error R from above. Construct a family of automorphic forms with bounds on complex sizes and integrality costs at finite places."),
    line("复范数给出 Gram 行列式上界。周期与局部因子又给同一行列式加指标的量提供下界。若 R 偏大，短形式上界过小，上下界便冲突。", "Complex norms bound a Gram determinant from above. Periods and local factors bound the same determinant-plus-index quantity from below. An excessively large R would make the upper bound too small.")
  ],
  frobenius: [
    line("对有限交换群使用特征正交关系，把群元素的条件写成和式。非分裂时二次特征取 −1，所以 1−χK 取 2，分裂时取 0。分歧素数由定义区别处理。", "Use character orthogonality to express a condition on an element of a finite abelian group. At inert primes the quadratic character is −1 and 1−χK is 2. At split primes it is zero. Ramified primes are handled separately by the definition."),
    line("Λ(n) 只支撑在素数幂上。对应的局部整除性贡献乘以 log p 后，可以加总成全局素数和。", "Λ(n) is supported on prime powers. Weight the associated local divisibilities by log p to sum them into a global prime-power expression.")
  ],
  normalize: [
    line("恒等式 (a/n−w)₊=w·(a/(wn)−1)₊ 把每个权重转成截断 x=a/w。", "The identity (a/n−w)₊=w·(a/(wn)−1)₊ converts each weight to a cutoff x=a/w."),
    line("在笔记的二次特征非平凡陪集上平均时，只有平凡特征与该二次特征的修正项保留下来。它们给出式 (3.3) 的主项。", "Averaging over the nontrivial quadratic coset in the note leaves the corrections for the trivial and quadratic characters. These produce the main term in (3.3).")
  ],
  characters: [
    line("精简版用 a 位做求和，以 b 位的权重 b 对应 x=a/b，其他权重 a/x₁ 对应 x₁。", "The condensed proof sums over a-places. The weight b at b-places gives the cutoff x=a/b, while the other weight a/x₁ gives cutoff x₁."),
    line("记 Φₐ、Φᵦ 为两类位。Lean 把 totalRemainder 写成 a·[|Φᵦ|(Rq₀(x)−Rq₀(x₁))+|Φₐ|R₁(x₁)]。后面除以 a·|Φᵦ| 就能求 Rq₀(x) 的上界。", "Write Φₐ and Φᵦ for the two sets of places. Lean expresses totalRemainder as a·[|Φᵦ|(Rq₀(x)−Rq₀(x₁))+|Φₐ|R₁(x₁)]. Dividing by a·|Φᵦ| will isolate the upper bound for Rq₀(x).")
  ],
  theta: [
    line("构造从源酉群到目标酉群的提升链。seesaw 允许把原周期改写为目标形式的提升，与源形式的复合提升比较。", "Construct a lift chain from the source to the target unitary groups. The seesaw identity rewrites the periods so that lifts of target forms can be compared to a composite lift of source forms."),
    line("对 CM theta 函数取方向导数，整理为受控的 jets。局部估值下界进入复合提升的整除因子。除去该因子可以缩小归一化向量的复范数。", "Express directional derivatives of CM theta functions as controlled jets. Their local valuation bounds become a divisibility factor for the composite lift. Dividing by that factor makes the normalized vectors smaller in complex norm."),
    line("定理 A 断言满足统一范数上界的整短形式张成源空间，并控制归一化的 Poincaré 像的指标。", "Theorem A gives integral short forms with a uniform norm bound that span the source, together with an index bound for their normalized Poincaré images.")
  ],
  galois: [
    line("先对适当的 Hecke 本征系统做基变换，再用 Frobenius 特征数据把它们联系到 ℓ 进表示。选择几何 Frobenius 和 Hodge–Tate 权重约定后，才能跟踪后续 twist 的符号。", "Base-change the relevant Hecke eigensystems, then relate their Frobenius data to ℓ-adic representations. Fix geometric Frobenius and the Hodge–Tate weight convention before tracking the signs of later twists."),
    line("笔记以 Shin、Caraiani 和 Barnet-Lamb–Gee–Geraghty–Taylor 等人的结果组织定理 4.1。精简 Lean 版只构造证明所需的相容性，导览的代码链接指向这一版本。", "Zhang organizes Theorem 4.1 around results of Shin, Caraiani, Barnet-Lamb–Gee–Geraghty–Taylor and others. The condensed Lean edition constructs the compatibility needed in the proof. The code links point to that version.")
  ],
  lattices: [
    line("有限位估值提供指数或清分母的成本，每个复嵌入提供 Gram 大小。格的高度与协体积把这些数据放进可比较的全局量。", "Finite-place valuations give index or denominator-clearing costs. Each complex embedding contributes a Gram size. Heights and covolumes put these data into comparable global quantities.")
  ],
  spanning: [
    line("先通过第二矩证明归一化 Poincaré 像足够分散。若像都集中于一个小子空间，得到的质量和第二矩界将不相容。", "A second-moment argument shows that normalized Poincaré images are sufficiently spread out. Concentration in a small subspace would conflict with the mass and second-moment bounds."),
    line("定理 B 选出少量平移，其像张成的维数至少为 (1−4/b²)·dim。再从短形式像中取一组线性无关向量，使它同时继承定理 A 的范数和指标上界。", "Theorem B selects a controlled number of translates whose images span dimension at least (1−4/b²)·dim. Choose independent vectors among the short-form images to inherit both bounds from Theorem A.")
  ],
  projection: [
    line("除以 Hecke 算子的本征值 a 实现投影。因为 a·eM⊂M∩V₁，eM/(M∩V₁) 是 eM/a·eM 的商。后者的长度等于秩乘以 ordλ(a)。", "Divide the Hecke operator by its eigenvalue a to realize the projection. Since a·eM⊂M∩V₁, the quotient eM/(M∩V₁) is a quotient of eM/a·eM, whose length is its rank times ordλ(a).")
  ],
  selmer: [
    line("从整格模掉某个 ℓ 进尺度后，Hecke 同余可以留下半单表示看不到的交叉项。把它们写成 1-cocycles，再按局部约束筛选。", "Reducing integral lattices at an ℓ-adic scale can retain off-diagonal terms from Hecke congruences. Write them as 1-cocycles and impose local restrictions."),
    line("所需长度由可除 Selmer 部分与局部修正共同控制。约束在坏位的代价由局部丢失和晶体条件相关模块记录。", "The relevant length is controlled by divisible Selmer parts together with local corrections. The local-loss and crystalline-condition modules account for costs at bad places.")
  ],
  fields: [
    line("候选扭曲需保持指定局部性质，并让相关的低阶幂仍然分歧。选取时还要控制出现于周期范数的 L 值比率。", "A candidate twist must retain prescribed local properties and keep the relevant low powers ramified. The selection must also control L-value ratios in period norms.")
  ],
  duality: [
    line("对奇 ℓ 使用 (1±(−1)ʲc)/2 分解。Poitou–Tate 对偶把局部化的核与 H² 及 H⁰ 修正联系起来。ℓ=2 时分母中的 2 不可逆，需另做估计。", "At odd ℓ, use (1±(−1)ʲc)/2 to split the group. Poitou–Tate duality relates the localization kernel to H² with H⁰ corrections. At ℓ=2 the denominator 2 is noninvertible, so a separate estimate is needed.")
  ],
  exceptional: [
    line("笔记先找出可能产生大长度的异常索引，再选择一段避开受影响索引过密的区间。圆分塔的增长估计控制所留代价。", "The note identifies exceptional indices that can give large lengths, then selects a window where they are sufficiently sparse. Growth estimates in cyclotomic towers control the remaining cost.")
  ],
  "denominator-total": [
    line("按素数累积清分母造成的 log 成本。在每个相关嵌入选择清分母矩阵，然后用行列式估计量化它对全局比较的影响。", "Sum logarithmic denominator-clearing costs over primes. At the relevant embeddings choose clearing matrices and measure their effect on the global comparison through determinants.")
  ],
  lower: [
    line("提升链中的每次交换把周期移到另一个空间。归一化后，范数比可用局部因子、L 值和高度界控制。", "Each exchange moves a period to another space in the lift chain. After normalization, local factors, L-values and height bounds control the norm ratios."),
    line("定理 C 以清分母所需的格指标 δ 修正平方 Gram 协体积的对数 V。指标计两次，因为 Gram 矩阵有两个变量。", "Theorem C corrects the logarithmic squared Gram covolume V by the clearing index δ. The index is counted twice because the Gram matrix has two arguments.")
  ],
  cancel: [
    line("对定理 A、B 选出的同一族，从上面估计 V+2δ。短向量的 log 范数界包含 mainAmount−m·totalRemainder。", "Bound V+2δ above on the family chosen by Theorems A and B. The short-vector log norm bound includes mainAmount−m·totalRemainder."),
    line("对这一族应用定理 C 得到下界，带有同一个 mainAmount。对消主项以后，借助秩 n 的下界把剩余误差转为 m·totalRemainder 的上界。", "Apply Theorem C to the same family to get a lower bound with the common mainAmount. Cancel it and use the lower bound on rank n to turn the residual errors into an upper bound for m·totalRemainder.")
  ],
  scales: [
    line("直观模型取 m=t√x，则 x/m+m=√x·(1/t+t)。拖动滑块看 t=1 两侧哪个误差占主导。", "In the simplified model set m=t√x, so x/m+m=√x·(1/t+t). Move the slider to see which error dominates on either side of t=1."),
    line("精简版需在可容许数据中同时验证整数尺度、素数水平、权重与位数约束。主项实际用到的尺度关系为 m≥√x 与 log b≤2x^ε。", "The condensed proof verifies integer scales, prime levels, weights and place counts together in admissible data. Its main bound uses m≥√x and log b≤2x^ε.")
  ],
  bound: [
    line("将 totalRemainder 的公式代入主不等式并整理。先得到 (φ(q₀)·(log b)⁶/m) 加上两项 x₁ 余量的绝对值。", "Insert the formula for totalRemainder into the main inequality and rearrange. The result is φ(q₀)·(log b)⁶/m plus two absolute remainder terms at x₁."),
    line("用 x₁ 的尺度和素数定理把两个余量各压到 x⁻²。把整数界传到实数 x，再缩小 ε 得所需的 x^(−1/2+ε)。", "Use the scale of x₁ and the prime number theorem to bound each auxiliary remainder by x⁻². Pass from integers to real x and shrink ε to obtain x^(−1/2+ε).")
  ],
  mellin: [
    line("逐项积分权重 (x/n−1) 对 x^(−s−1) 的 Mellin 变换，得到 n⁻ˢ/[s(s−1)]。这给对数导数乘上的显式因子。", "Integrate the weight (x/n−1) against x^(−s−1) term by term to obtain n⁻ˢ/[s(s−1)]. This is the explicit multiplier of the logarithmic derivative."),
    line("若 ρ 是重数 mρ 的零点，则 L′/L 的留数为 mρ。笔记的正权重组合使同一零点的加权重数相加，因而不会在组合变换中抵消。", "At a zero ρ of multiplicity mρ, the residue of L′/L is mρ. The note's positive weights add multiplicities at common zeros, so their poles survive in the combined transform.")
  ],
  "one-sided": [
    line("笔记把 x 换成 eᵘ。对变换取 k 阶导数，积分权重乘上 uᵏ/k!。选择 k 与 log Y 同阶，把大部分积分质量推入有上界的长区间。", "The note substitutes x=eᵘ. The k-th transform derivative multiplies the integral weight by uᵏ/k!. Choosing k on the scale of log Y concentrates mass in the window with an upper bound."),
    line("单边界通过 |Aₖ(t)|+Aₖ(0)≤2∫g₊(u)·uᵏe^(−σu)/k! du 使用。距离更近的极点会强迫导数增长快于这条上界。", "Use the one-sided bound via |Aₖ(t)|+Aₖ(0)≤2∫g₊(u)·uᵏe^(−σu)/k! du. A closer pole would force derivatives to grow faster than this bound allows."),
    line("精简版另选二次扭曲并对 Rq 使用 Landau 型极点准则。右侧若有零点 ρ，可选 1/2<β<Re(ρ)，从已得的 Rq 上界导出矛盾。", "The condensed proof instead chooses a quadratic twist and applies a Landau-type pole criterion to Rq. Given a right-hand zero ρ, choose 1/2<β<Re(ρ) and contradict the established Rq bound.")
  ],
  reflection: [
    line("本原特征的完备 L 函数把左侧零点 ρ 反射为对偶特征的右侧零点 1−ρ。γ 因子在开临界带中有限且非零，所以反射可以用于 L 的零点。", "For a primitive character, the completed L-function reflects a left-hand zero ρ to a right-hand zero 1−ρ for the dual character. The gamma factor is finite and nonzero in the open critical strip."),
    line("对非本原特征，所补的每个因子满足 |χ*(p)p⁻ˢ|<1（Re(s)>0），所以不会补出新的临界带零点。取模 1 即得 ζ 的结论。", "For imprimitive characters each additional factor satisfies |χ*(p)p⁻ˢ|<1 in Re(s)>0, so it introduces no critical-strip zeros. Modulus 1 recovers the conclusion for ζ.")
  ]
};
