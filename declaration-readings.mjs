// Names identify declarations in the Lean revisions recorded by the atlas.
export const declarationReadings = {
  "New.SiegelWeil.rallis_inner_product_cosetTerm": [
    "在指定的酉群和 sharp 数据下，提升后两个形式的内积可以写成加权陪集求和。取两个形式相同就给出提升后范数的平方。",
    "For the specified unitary groups and sharp data, the inner product of two lifted forms is a weighted coset sum. Taking the two forms equal gives the squared norm of a lift.",
  ],
  "New.Data.exists_hasSum_rallisTerm_inner_singleLift": [
    "把 Rallis 的陪集公式用于证明中的一次具体提升，得到该提升的 Gram 配对。后续代码再由这项计算求提升的伴随与范数。",
    "Apply the coset form of Rallis’s formula to one lift in the proof to compute its Gram pairing. The subsequent argument uses that calculation to estimate the lift through its adjoint.",
  ],
  "New.Data.seesaw_identity": [
    "同一个自守形式可以沿两条提升链计算。选好平移后，两次计算只差一个非零常数，于是可以在容易估计的一侧计算，再把结果带回原来的形式。",
    "There are two ways to lift the same automorphic form. With suitable translates, the two answers differ by one nonzero scalar. This lets the proof estimate a lift on the side where its size is easier to control.",
  ],
  "New.Data.span_short_integralRamified_eq_top": [
    "把整形式送入目标空间，再作 theta 提升。那些在每个指定平移、每个复嵌入下都满足长度上界的整形式，已能张成整个源空间。后面就可以从中挑选独立向量。",
    "Start with integral forms whose lifted images satisfy a length bound for every specified translate and complex embedding. They already span the whole source space, so later steps can choose independent vectors from this collection.",
  ],
  "New.Data.isSpread_goodPoincare": [
    "先在目标空间里圈出一个子空间。这个结果保证能选到一个平移，并限制有多少源空间方向会落入其中。已有方向占比还小时，就能用平移找到新的方向。",
    "Pick a subspace of the target. For some translate, the theorem bounds how many source directions can land inside it. When the chosen subspace is small, this gives a way to find directions outside it.",
  ],
  "New.Data.exists_le_finrank_iSup_range_normalizedPoincare": [
    "可以挑出有限多个平移，让归一化 Poincaré 映射的像合起来覆盖至少 1−4/b² 的目标维数。定理也限制需要多少平移，使后面的大小估计仍然可用。",
    "A finite selection of translates makes the normalized Poincaré images span at least a fraction 1−4/b² of the target dimension. The theorem also bounds the number of translates needed, keeping the subsequent size estimates under control.",
  ],
  "New.Data.enough_forms": [
    "目标空间有正维数，而且只需数量受控的平移，就能在其中找到几乎满维的像。主不等式用这个维数保证来选择一族足够大的线性无关形式。",
    "The target has positive dimension, and a controlled number of translates gives images spanning almost all of it. The main inequality uses this dimension guarantee to select a sufficiently large independent family.",
  ],
  "New.Data.integral_forms_long": [
    "取一族线性无关、几乎占满目标维数的形式。清分母的成本越小，它们提升后的行列式就越难同时变小。这里给出两种成本之和的下界，供后面与上界比较。",
    "Take an independent family filling nearly all target dimensions. If its denominators are cheap to clear, its lifted determinants cannot all be small. The theorem gives a lower bound combining these two costs, ready to compare with the upper bound.",
  ],
  "New.Selmer.exists_mFoldTwist_hasDivisibleSelmerLengthLe": [
    "给定满足条件的一族 Galois 表示，可以选同一个辅助特征，使它的前 m 个幂都适用。每个幂都把相关 Selmer 群的长度和指定 L 值比的赋值压在预算内，后面才能统一控制分母。",
    "For a suitable family of Galois representations, one auxiliary character works through its first m powers. Each power bounds the relevant Selmer lengths and valuations of specified L-value ratios, giving uniform input for the denominator estimates.",
  ],
  "New.Selmer.denominatorLe_clearingBound": [
    "把整形式投影到选定的提升子空间时，系数可能出现分母。在辅助扭曲和张成条件下，定理构造一个算子恢复所需的整性，并限制它在素数 ℓ 处的行列式损失。",
    "Projecting an integral form onto a chosen lift space can introduce denominators. Under the twist and spanning hypotheses, an operator restores the required integrality, with a bound on the determinant cost at the prime ℓ.",
  ],
  "New.star_inequality": [
    "用同一族形式比较行列式的上下界，两边共有的主项消去，留下 m 倍的总素数余量 ≤ f·a·(log b)⁵。接下来要从这个总量里解出想控制的那一个素数和。",
    "Compare upper and lower determinant bounds for the same family of forms. Their common main term cancels, leaving m times the total prime remainder at most f·a·(log b)⁵. The next task is to isolate one prime sum inside that total.",
  ],
  "New.Data.totalRemainder_eq": [
    "总余量由三个可以分开的量组成。目标量是尺度 x 处的素数余量，另外两项都取在辅助尺度 x₁。这个精确恒等式让后面可以移项，单独估计目标量。",
    "The total remainder splits exactly into three contributions. The one of interest is evaluated at x, while both others are evaluated at an auxiliary scale x₁. This identity lets the proof isolate the target term.",
  ],
  "New.Data.primeRemainder_le": [
    "把总余量的展开代入主不等式，就得到目标素数余量的上界。右边只剩一个带 1/m 的显式项，以及两个在 x₁ 处取绝对值的辅助误差。",
    "Substitute the expansion of the total remainder into the main inequality. The prime remainder at x is then bounded by an explicit term containing 1/m and two absolute errors at the auxiliary scale x₁.",
  ],
  "New.eventually_exists_data": [
    "每给一个充分大的整数 x，都能造出证明需要的整套数据，包括辅助尺度 x₁、权重 b，以及约为 √x 的二次幂 m。这样，前面关于一组数据的估计就能用于每个足够大的 x。",
    "For every sufficiently large integer x, the proof constructs the required data, including an auxiliary scale x₁, a weight b and a power of two m of size about √x. Estimates proved for one such data set now apply throughout the large-x range.",
  ],
  "New.eventually_exists_data_scales": [
    "构造给出 log b ≤ 2xᵋ、m ≥ √x、log x₁ ≥ x^(ε/12)。这三个条件分别限制对数损失、带来平方根因子，并让辅助误差足够小。",
    "The construction supplies three estimates used next. The bound log b ≤ 2xᵋ limits logarithmic losses, m ≥ √x supplies the square-root saving, and log x₁ ≥ x^(ε/12) makes the auxiliary errors small.",
  ],
  "New.eventually_abs_primeRemainder_exp_le": [
    "当辅助尺度写成 exp(l)，且 l 至少为 x^(ε/12) 时，素数定理使这里的两项余量的绝对值都至多为 x⁻²。于是它们比目标的平方根量级还小。",
    "Write the auxiliary scale as exp(l), with l at least x^(ε/12). The prime number theorem bounds both auxiliary remainders there in absolute value by x⁻² for large x, below the size of the square-root estimate being sought.",
  ],
  "New.eventually_primeRemainder_natCast_le": [
    "合并参数选择和两项辅助误差的估计，得到所有充分大整数 x 上的单边上界，指数为 −1/2+6ε。证明先在整数上做到这一点，再填补相邻整数之间的空隙。",
    "Combine the parameter choices with the two auxiliary error estimates. At every sufficiently large integer x, the remainder has a one-sided upper bound of exponent −1/2+6ε. This gives the integer estimates needed to cover real arguments as well.",
  ],
  "New.eventually_primeRemainder_le_mul_rpow": [
    "对构造所要求的模数和素数，比较实数 y 与它的整数部分。这样对每个 ε>0，所有充分大的实数 y 都满足 R(y) ≤ C·y^(−1/2+ε)。零点判据需要的正是这种连续范围上的单边上界。",
    "For the prescribed modulus and prime, compare each real y with its integer part. For every ε>0 this gives R(y) ≤ C·y^(−1/2+ε) at every sufficiently large real y, the one-sided estimate on a continuous range needed by the zero criterion.",
  ],
  "New.isPolar_primeRemainder": [
    "把加权素数余量作积分变换。其可能的极点至多是一阶，留数记录原 L 函数与二次扭曲 L 函数的零点重数之差，再对特征求和。这使有关素数的大小估计能够约束零点。",
    "Take an integral transform of the weighted prime remainder. Its possible poles are at most simple, and their residues record differences between zero multiplicities of L-functions and their quadratic twists, summed over characters. Prime estimates can now constrain zeros.",
  ],
  "New.exists_entireL_quadTwist_ne_zero": [
    "先固定 β>1/2 和要检查的高度 H。在规定的同余类中可选一个素数作二次扭曲，使所有相关扭曲 L 函数去掉可能的极点后，在 Re(s)≥β、|Im(s)|≤H 的区域都无零点。这样就能辨认留数中的原始零点。",
    "Fix β>1/2 and a height H. One prime in the specified residue class gives a quadratic twist for which all the relevant pole-corrected L-functions are zero-free in Re(s)≥β, |Im(s)|≤H. This lets the residue calculation distinguish zeros of the original functions.",
  ],
  "New.IsPolar.landau": [
    "设 β>0，且一个实函数的积分变换具有指定的留数。如果原函数最终满足给定的单边指数上界，且 β 右侧实点处留数的实部非负，那么整个 Re(s)>β 区域的留数都为零。这一步把大小估计转成无极点结论。",
    "Fix β>0 and an integral transform with the prescribed residues. An eventual one-sided exponential bound on the original function, together with a sign condition on residues at real points to the right of β, forces every residue in Re(s)>β to vanish. This converts a size bound into a pole exclusion.",
  ],
  "New.LFunction_ne_zero_of_primeRemainder_le": [
    "固定 β>1/2。若指定同余类里的每个素数都给出 R(x) ≤ A·x^(β−1) 的最终上界，则所取模数的每个 Dirichlet L 函数在 Re(s)>β 且 s≠1 处都无零点。这里接上了素数估计与零点问题。",
    "Fix β>1/2. If every prime in the specified residue class gives an eventual upper bound R(x) ≤ A·x^(β−1), then every Dirichlet L-function of the chosen modulus is nonzero at s≠1 with Re(s)>β. This is where the prime estimates meet the zero problem.",
  ],
  "New.grh": [
    "假设有一个实部大于 1/2 的候选零点。在它与临界线之间取一道竖线 β，把已证的素数余量上界交给无零点判据，就可排除它。s=1 单独处理，主特征在这里的极点除外。",
    "Consider a candidate zero to the right of 1/2. Put a vertical line β between it and the critical line, then feed the proved prime-remainder bound into the zero criterion to rule it out. The point s=1 is handled separately, with the pole of the principal character excluded.",
  ],
  "TauCeti.zeroFreeRightOf_iff": [
    "零点的亚纯阶为正，极点的阶为负。因此要验证一条竖线右侧无零点，可以逐点验证函数的亚纯阶至多为零。这给 Lean 一个能直接使用的判别条件。",
    "Zeros have positive meromorphic order and poles have negative order. To check that a half-plane is zero-free, Lean can therefore check point by point that the order is at most zero.",
  ],
  "DirichletCharacter.meromorphicOrderAt_LFunction_pos_iff": [
    "对于 Dirichlet L 函数，某点的亚纯阶为正，恰好意味着函数在那里取零且该点并非主特征在 1 处的极点。这把函数值形式的结论接到按阶定义的无零点条件上。",
    "For a Dirichlet L-function, positive meromorphic order means precisely that its value vanishes away from the principal character’s pole at 1. This connects the value-based theorem to the order-based definition of a zero-free region.",
  ],
  "DirichletCharacter.zeroFreeRightOf_one_half_LFunction_iff_re_eq_one_half": [
    "对给定特征，右半平面无零点等价于临界带内的每个零点都在 Re(s)=1/2 上。函数方程给出反射对称性，使一个半平面的信息足以约束另一半。",
    "For a fixed character, having no zeros right of 1/2 is equivalent to every zero in the critical strip lying on Re(s)=1/2. Reflection symmetry supplies the information about the other half of the strip.",
  ],
  "New.zeros_on_line": [
    "给定所有 Dirichlet L 函数在临界线右侧的无零点结论，逐个特征应用反射定理。带内左半边的零点也随之被排除，剩下的只可能在临界线上。",
    "Start with right-half-plane nonvanishing for all Dirichlet L-functions. Apply the reflection theorem to each character. This also excludes zeros in the left half of the strip, leaving the critical line.",
  ],
  "DirichletLZerosOnLine": [
    "这里写清要证明的命题。任取正模数、一个 Dirichlet 特征和一个满足 0<Re(s)<1 的零点 s，目标都是推出 Re(s)=1/2。后面的同名结论引用这一定义。",
    "This definition fixes the target. Take any positive modulus, any Dirichlet character and a zero s with 0<Re(s)<1. The required conclusion is Re(s)=1/2. The exported theorem refers back to this proposition.",
  ],
  "LFunction_ne_zero_of_half_lt_re": [
    "这是对外提供的右半平面结论。给定任意 Dirichlet 特征，只要 Re(s)>1/2，其 L 函数值就非零，主特征在 s=1 的情形除外。证明直接使用已建立的 New.grh。",
    "This exported theorem supplies the half-plane form. For any Dirichlet character and any s with Re(s)>1/2, the L-value is nonzero, with the principal character at s=1 excepted. Its proof directly uses New.grh.",
  ],
  "LFunction_eq_zero_re": [
    "把已经证明的右侧无零点结论交给 Dirichlet 反射引理，得到任意 Dirichlet 特征在临界带内的零点全在中线上。这是仓库提供给后续代码调用的 GRH 结论。",
    "Apply Dirichlet reflection to the proved half-plane result. Every zero in the critical strip for any Dirichlet character lies on its middle line. This is the Dirichlet GRH statement exported for use by other Lean code.",
  ],
  "LFunction_eq_zero_re_of_isPrimitive": [
    "本原特征不能从更小模数的特征诱导得到。它们包含在前一步允许的所有 Dirichlet 特征之中，因此直接代入一般定理，就得到常用的本原特征版本。",
    "A primitive character does not come from a smaller modulus. Since the preceding result covers every Dirichlet character, specializing it to primitive characters gives this familiar form of the theorem.",
  ],
  "completedRiemannZeta_one_sub": [
    "补上无穷处的 Γ 因子，得到完备函数 Λ。函数方程给出 Λ(1−s)=Λ(s)，所以这两个镜像位置的函数值相同。这是把 ζ 的右侧信息送到左侧的对称性。",
    "Adding the gamma factor at infinity gives the completed function Λ. Its functional equation says Λ(1−s)=Λ(s), so reflected points have equal values. This is the symmetry that carries information from the right side to the left.",
  ],
  "riemannZeta_def_of_ne_zero": [
    "在 s≠0 时，Lean 将 ζ(s) 写成 Λ(s)/Γℝ(s)。反射公式适用于分子 Λ，平凡零点的处理涉及分母 Γℝ，这一等式把两者接回普通 ζ 函数。",
    "For s≠0, Lean writes ζ(s) as Λ(s)/Γℝ(s). Reflection applies to the numerator Λ, and the gamma factor accounts for the exceptional points. The identity brings those facts back to ordinary zeta.",
  ],
  "Complex.Gammaℝ_eq_zero_iff": [
    "在 Lean 对极点赋值的约定下，Γℝ 在 0、−2、−4 等点取值为零。反射证明用这个列表识别需要单独处理的位置，其中负偶整数正是 ζ 的平凡零点。",
    "Lean assigns values even at poles, and in its convention Γℝ takes the value zero at 0, −2, −4 and so on. The reflection proof uses this list to identify exceptional points, including the negative even integers where zeta has its trivial zeros.",
  ],
  "riemannZeta_zero": [
    "ζ(0)=−1/2，所以 0 这个特殊位置可以直接排除。反射证明随后使用只在 s≠0 时写下的 ζ 与完备 ζ 的关系。",
    "Since ζ(0)=−1/2, the point 0 can be ruled out immediately. The reflection proof can then use the formula relating zeta to completed zeta away from 0.",
  ],
  "New.zeta_zeros_on_line": [
    "取模 1 的特征，就能把 Dirichlet 无零点结论用在 ζ 上。再比较 s 与 1−s，处理 Γ 因子带来的平凡零点和特殊点，便得到 ζ 的非平凡零点都在临界线上。",
    "Use the character of modulus 1 to apply Dirichlet nonvanishing to zeta. Compare s with 1−s and account for the gamma factor and exceptional points. The nontrivial zeta zeros must lie on the critical line.",
  ],
  "riemannHypothesis": [
    "这里把右半平面的无零点证明和 ζ 的反射引理合在一起，得到 Mathlib 定义的经典黎曼猜想。沿两条调用边，可以分别看到右侧零点如何被排除，以及左侧怎样由对称性得到控制。",
    "This pairs right-half-plane nonvanishing with the zeta reflection lemma to prove Mathlib’s formulation of the classical Riemann hypothesis. Its two incoming calls show what rules out zeros on the right and how symmetry controls the left.",
  ],
  "riemannZeta_eq_zero_re": [
    "给出一个 ζ 的零点 s，排除负偶整数和 s=1，便能调用这个定理读出 Re(s)=1/2。它将前一个经典 RH 结论以可直接对单个零点使用的形式提供出来。",
    "Give this theorem a zero s of zeta, exclude the negative even integers and s=1, and it yields Re(s)=1/2. It exposes the preceding classical RH result in a form that can be applied to an individual zero.",
  ],
};
