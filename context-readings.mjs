import { paperRoles } from "./result-links.mjs";

// These are the files linked directly from the 23 guide steps. The descriptions
// follow their module headers at the pinned revision, including the narrower
// hypotheses used in the formal version.
const featuredModules = {
  "Statements": ["这里规定什么才算证明了猜想。它分别写出右半平面的无零点条件、开临界带中的零点结论，并单独列出本原特征的版本。", "This file fixes what the proof must deliver. It distinguishes nonvanishing in the right half-plane from the assertion about zeros in the open critical strip, and also states the primitive-character version."],
  "Main": ["这是核对最终结论的入口。这里把已经证明的半平面无零点结论和两个反射引理组装成五个可供 Lean 调用的定理。", "This is where to check the final claims. Five exported theorems assemble the half-plane nonvanishing result with the two reflection lemmas."],
  "New/Main": ["先假设临界线右侧无零点。这里对 Dirichlet L 函数和 ζ 函数分别使用函数方程，把临界带左侧可能的零点反射到已排除的右侧。", "Assume the right half of the strip is zero-free. This file treats Dirichlet L-functions and zeta separately, reflecting a possible zero on the left into the region already excluded."],
  "New/Reduction/OneSidedBound": ["这里把行列式比较真正变回素数估计。在辅助尺度用素数定理压小误差，留下目标尺度上的单边平方根界，再把这个界送入无零点准则。", "Here the determinant comparison becomes a prime estimate again. The prime number theorem suppresses the errors at the auxiliary scale, leaving a one-sided near-square-root bound at the target scale for the zero-free criterion."],
  "New/Reduction/Zeros/PrimeNumberTheorem": ["主不等式同时带有目标尺度和辅助尺度的余量。这个文件证明余量在充分大的辅助尺度处足够小，使后面可以单独估计目标项。", "The main inequality contains remainders at both the target and auxiliary scales. This file makes the latter small at a sufficiently large cutoff, so the target term can be isolated."],
  "New/Reduction/MainInequality": ["上下界估计的是同一族形式的协体积，并计入相同的格指标。放在一起比较，两个估计共有的主项抵消，剩下的是对素数总余量的限制。", "Both estimates concern the covolume of the same family of forms, with its lattice index taken into account. Comparing them cancels the shared main term and constrains the total prime remainder."],
  "New/Reduction/PrimeSums": ["这个文件把加权素数和拆成预期主项和偏差，再把所有偏差写成几个尺度上的余量。这样从周期得到的总估计才可以用于单独一个素数计数问题。", "Weighted prime sums are split into an expected main term and a discrepancy. Expressing the total discrepancy through remainders at a few cutoffs makes the period estimate usable for an individual prime-counting problem."],
  "New/Congruences/FirstOrder/DenominatorBound": ["整形式作正交投影后可能出现分母。这里用 Ribet 方法找一个算子，使适当的投影重新成为整形式，并限制这个算子特征值的赋值。", "Projecting an integral form orthogonally can introduce denominators. Ribet’s method supplies an operator that restores integrality for the relevant projections and bounds the valuations of its eigenvalues."],
  "New/Determinant/Twist/FitTwists": ["给 Hecke 特征加上扭曲后，特殊 L 值会改变。这里把新旧 L 值写成比值，并定义对这些比值的算术损失有统一控制的扭曲族。", "Twisting a Hecke character changes its special L-values. This file forms the ratios of twisted to original values and specifies the uniform arithmetic control required of a family of twists."],
  "Lib/Cyclotomic/OddSha": ["在分圆域的子域上，一族不分歧的上同调类可由有限多个 Galois 元素检测。这里利用这种检测，给特定模型中的奇部上同调群建立统一界。", "Over subfields of cyclotomic fields, a finite list of Galois elements detects the specified unramified cocycles. The file uses this to obtain a uniform bound for a model of the odd part of the cohomology group."],
  "New/Congruences/Selmer/StickelbergerSystems": ["把不同辅助素点集合上的群环元素收集成一个系统。增添素点时，其特征值按 Euler 因子变化，因此可以追踪扭曲引起的变化。", "This packages group-ring elements for different sets of auxiliary places. Their character values change by Euler factors when places are added, making the effect of twisting traceable."],
  "New/Congruences/Selmer/LValueSystems": ["这里把整测度送入类群的群环；在扭曲特征处取值就能读出 L 值的比。于是前一步抽象定义的系统有了可用于估值的具体对象。", "An integral measure is sent into group rings of class groups. Evaluating at twists recovers ratios of L-values, giving concrete arithmetic data for the abstract system."],
  "New/Congruences/Selmer/RootsOfUnity": ["需要避开那些让若干多项式都变得过于可整除的取值。这个文件在单位根中同时选点，控制代入后额外增加的赋值。", "One needs evaluation points at which several polynomials do not become too divisible. The file chooses roots of unity simultaneously and bounds the extra valuation incurred by evaluating there."],
  "New/Congruences/FitTwistsExist": ["把前面的 Selmer 估计合并起来，对每个相关的素数和嵌入找到一族扭曲。它的前若干个幂都满足后面行列式论证要求的控制。", "The Selmer estimates are collected into an existence result. For each relevant prime and embedding there is a family of twists whose first several powers meet the bounds needed in the determinant argument."],
  "New/Reduction/Data/FieldsAndPlaces": ["给定模数和满足同余条件的素数，这里构造一个虚二次数域与分圆域的合成域。文件数出无穷位并描述单位根，为后续求和固定索引。", "From the modulus and a prime in the required congruence class, the file forms a compositum of an imaginary quadratic and a cyclotomic field. It counts infinite places and describes roots of unity, fixing indices for later sums."],
  "New/Congruences/Selmer/TwistingTheorem": ["这里要用同一个温分歧特征满足多项要求。它的前若干个幂同时限制分歧、主要直和分量的 Selmer 长度和特殊 L 值比的赋值。", "A single tame character has to satisfy several constraints. Its first several powers simultaneously control ramification, Selmer lengths for the main summands, and valuations of special L-value ratios."],
  "New/Derivatives/Field/PrimeDecomposition": ["有理素数进入选定的 CM 域后会分裂成哪些素理想，决定后续局部求和怎样计数。这里对远离导子和判别式的素数算出分解。", "The way a rational prime splits in the chosen CM field determines how local contributions are counted. This file computes the decomposition away from the conductor and discriminant factors."],
  "Lib/GaloisRep/Main/AllRanks": ["从定酉群的代数模形式出发，这里为相应本征数据构造 Galois 表示，并在规定的球形局部条件下比较两边的数据。后面据此研究整格和同余。", "Starting with algebraic modular forms on definite unitary groups, this file supplies attached Galois representations and the specified spherical local compatibility. The resulting data support the later study of lattices and congruences."],
  "New/Congruences/GaloisRepresentations/AttachedRepresentations": ["这里检查已经附着的 Galois 表示能够放进证明选定的提升环境，并处理共轭自对偶。这样后续的同余估计可以作用在具体的表示上。", "This checks that the attached Galois representations fit the chosen lifting setup and treats conjugate self-duality. It lets the later congruence estimates work with the particular representations constructed here."],
  "New/Reduction/Lattices/TwistedLattice": ["同一个复向量在不同扭曲下有不同的像。这个文件同时记录这些像的内积和各有限位的整格，使复范数和整除性可以放进同一估计。", "A complex vector has different images under different twists. This file records their inner products and their lattices at finite places, so that complex size and divisibility can enter a common estimate."],
  "New/Reduction/Lattices/Heights": ["高度把所有复嵌入和有限位上的大小整理成一个量。这里给出它在乘法、取界和乘积公式下的规则，供后续把局部损失合并起来。", "A height packages sizes at complex embeddings and finite places. The rules for products, bounds and the product formula allow later estimates to combine local losses."],
  "New/Determinant/Chain/NormOfChain": ["复合提升在体积上放大或缩小多少，可以从每一级 theta 提升的体积算出。这里把链的整体系数写成各级因子的乘积。", "How much the whole chain expands volume can be computed one theta lift at a time. The file expresses the volume factor for the composite as a product of the factors from the individual lifts."],
  "New/Determinant/Twist/LongForms": ["当一族整形式张成目标空间几乎全部维数时，它们的协体积连同指标修正有一个下界。这是与短形式上界进行比较所需的定理 C。", "A family of integral forms spanning almost all of the target has a lower bound on its covolume together with an index correction. This is Theorem C, the estimate paired with the upper bound from short forms."],
  "New/Reduction/Zeros/PrimeError": ["先从某些同余类中的素数幂和扣除主项，得到余量 Rq。再看它的积分变换；Dirichlet L 函数及其二次扭曲的零点会在变换中留下极点信息。", "Subtract a main term from a weighted count of prime powers in selected congruence classes to get Rq. Its integral transform carries pole information from zeros of Dirichlet L-functions and their quadratic twists."],
  "New/Reduction/Zeros/Criterion": ["给定所有充分大尺度上的单边余量界，并对合适同余类的辅助素数满足相应条件，这里就能排除指定直线右侧的 L 函数零点。它是从素数估计回到猜想的接口。", "An eventual one-sided remainder bound, with the required auxiliary primes in a congruence class, rules out L-function zeros to the right of a specified line. This is the passage back from a prime estimate to the zero problem."],
  "Lib/Analytic/Landau": ["Landau 引理限制非负测度生成函数在收敛边界的解析性。这个文件把它用于具有指定留数符号的变换，从余量的单边界提取极点信息。", "Landau’s lemma constrains analyticity at the convergence boundary of a nonnegative measure’s generating function. The file applies it to transforms with the required residue signs to deduce pole information from a one-sided bound."],
  "Lib/Analytic/QuadraticTwist": ["辅助二次扭曲若在关注的区域产生新零点，就会妨碍辨认原来的零点。这里用零点密度估计，在给定同余类中找一个素数，使相应扭曲在指定矩形内无零点。", "Zeros of an auxiliary quadratic twist could obscure the zeros under study. A zero-density estimate finds a prime in the given congruence class whose twists are zero-free in the specified box."],
  "New/Reduction/IntegralTargetForms": ["目标空间中哪些形式应算作整形式并不直接可见。这里用它们经提升后的整性来定义，并把目标空间放进扭曲格的框架。", "Integrality is not immediately visible in the target space. The file defines it using integrality of lifted forms, placing the target in the twisted-lattice framework."],
  "New/Reduction/Data/Existence": ["前面的不等式只对满足许多条件的数据有效。这里为每个充分大的整数 x 同时构造所需的秩、数域、位、尺度和辅助素数，使估计能应用到每个这样的 x。", "The inequality needs a collection of data satisfying many constraints. For each sufficiently large integer x this file constructs the ranks, field, places, scales and auxiliary primes, allowing the estimate at every such x."],
  "New/Congruences/FirstOrder/RibetElement": ["Ribet 方法从同余的表示里提取上同调类。这里选择系数环及表示模型，用局部损失和 Selmer 群限制主要分量中可能出现的余圈。", "Ribet’s method extracts cohomology classes from congruent representations. This file chooses coefficient rings and models, then bounds the available cocycles for a main summand using the local loss and the Selmer group."],
  "New/Congruences/LocalLoss/CrystallineDefect": ["把全局扩张类限制到 ℓ 上方的位时，局部条件会带来误差。这里对相应分量的 Tate 对偶给出这个局部缺陷的归一化上界。", "Restricting a global extension class at a place above ℓ introduces a local condition. This file bounds the normalized local defect for the Tate dual of the relevant summand."],
  "New/Spanning/SecondMoment/SpanningTheorem": ["要让短形式的估计有用，必须保证像空间覆盖足够多的方向。这里用第二矩估计控制 Poincaré 映射的像如何分布，并给出可用的平移。", "For a bound on short forms to be useful, their images must reach enough directions. A second-moment estimate controls the spread of the Poincaré images and supplies a suitable translate."],
  "New/Reduction/ShortAndEnough": ["定理 A 给出范数小的整形式，定理 B 保证适当的像在目标空间里张成足够多的方向。这个文件把两项性质合在能用于协体积上界的一族形式上。", "Theorem A produces integral forms of small norm. Theorem B ensures that suitable images span enough of the target. This combines both properties in the family used for the covolume upper bound."],
  "New/UpperBound/Seesaw/SeesawIdentity": ["seesaw 恒等式允许把一次配对中的提升移到另一侧。沿链反复这样做，目标空间中的周期就能通过较容易估计的复合提升来表示。", "The seesaw identity moves a lift from one side of a pairing to the other. Repeating this along the chain rewrites the target periods in terms of a composite lift that can be estimated."],
  "New/Derivatives/Divisibility/Count": ["这里直接数 theta 展开中的导数项能被多少个素因子整除。把形式化级数写成规定的标准形后，特定子式的乘积给出可预测的整除因子。", "This counts divisibility in derivatives of the series used for theta functions. Once the series is in the prescribed normal form, products of specified minors determine a predictable divisibility factor."],
};

// A bibliography item identifies a work. The page where Zhang cites it and
// the locator *inside* that work stay separate in the graph.
const publicationSubjects = {
  AB95: ["算术 Hilbert–Samuel 定理把整截面的渐近计数与算术体积联系起来。", "An arithmetic Hilbert–Samuel theorem relates asymptotic counts of integral sections to arithmetic volume."],
  ALB23: ["文章用棱柱 Dieudonné 理论描述 p 可除群。书目还附有勘误，核对原陈述时应一并阅读。", "The article studies p-divisible groups through prismatic Dieudonné theory. An erratum is linked alongside the original."],
  AMRT75: ["这本书研究怎样给局部对称簇加上边界，得到可处理的光滑紧化。", "The book studies how to add a boundary to a locally symmetric variety to obtain a smooth compactification."],
  AS95: ["作者研究伴随线丛何时有足够多的整体截面来区分点。", "The authors study when adjoint bundles admit enough global sections to separate points."],
  Alp26: ["这是 Alpöge 公布论证及早期 Lean 材料的入口。Zhang 在各节用它标明所讲论证的来源。", "Alpöge’s announcement points to the argument and its early Lean materials. Zhang cites it throughout to identify the proof under discussion."],
  BF03: ["紧框架把向量分散在许多方向上，同时允许冗余。文章研究这类有限归一化框架。", "A tight frame spreads vectors across directions while allowing redundancy. This paper studies finite normalized frames of this kind."],
  BFEH15: ["作者借助 Hermitian 格给代数整数的 K 群建立界。", "The authors use Hermitian lattices to obtain bounds in the K-theory of algebraic integers."],
  BK90: ["Bloch 与 Kato 把动机 L 函数的特殊值同局部条件、Selmer 群和 Tamagawa 数联系起来。", "Bloch and Kato relate special L-values of motives to local conditions, Selmer groups and Tamagawa numbers."],
  BLGGT14: ["文章处理 ℓ=p 时的局部–整体相容性，比较局部自守数据和附着 Galois 表示的数据。", "This treats local–global compatibility at ℓ=p, comparing local automorphic data with the data of an attached Galois representation."],
  BMS18: ["整 p 进 Hodge 理论同时保留上同调中的 p 进信息和整结构。", "Integral p-adic Hodge theory keeps track of integral structure as well as p-adic cohomological data."],
  BS22: ["文章建立棱柱与棱柱上同调的框架，用来联系不同的 p 进上同调理论。", "Prisms and prismatic cohomology give a framework connecting different p-adic cohomology theories."],
  BV89: ["文章估计正线丛的高次幂所对应的解析挠率。", "The paper estimates the analytic torsion associated with high powers of a positive line bundle."],
  Beh46: ["Behrend 构造了相当稠密、却不含三项等差数列的整数集合。", "Behrend constructs relatively dense sets of integers containing no three-term arithmetic progression."],
  Bos01: ["Bost 从数域上叶状结构的几何与算术性质研究代数叶。", "Bost studies algebraic leaves of foliations over number fields through their arithmetic and geometric properties."],
  CH13: ["文章构造与自守表示相联系的 Galois 表示，为比较两侧本征数据提供对象。", "This constructs Galois representations associated with automorphic representations, providing objects whose eigenvalue data can be compared."],
  CHL11: ["这是自守 Galois 表示构造的第一部分。这里的核心对象是从自守信息中提取的 Galois 作用。", "This is the first part of a construction of automorphic Galois representations. The object to look for is the Galois action recovered from automorphic data."],
  CHT08: ["作者研究何时能把模 ℓ 表示的自守性提升到某些 ℓ 进表示。", "The authors study conditions under which automorphy lifts from a mod-ℓ representation to particular ℓ-adic representations."],
  CS49: ["Chowla–Selberg 公式把某些椭圆周期同 Gamma 值相联系。这里还附有后来的完整论文。", "The Chowla–Selberg formula links certain elliptic periods with gamma values. The later full paper is also linked."],
  Car12: ["文章用邻近循环上的单值作用来检验局部–整体相容性。", "This studies local–global compatibility via the monodromy action on nearby cycles."],
  Clo91: ["Clozel 研究与自对偶的一般线性群自守表示相联系的 Galois 表示。", "Clozel studies Galois representations associated with self-dual automorphic representations of general linear groups."],
  DR80: ["Deligne 与 Ribet 研究全实数域上阿贝尔 L 函数在负整数处的取值及其算术性质。", "Deligne and Ribet study special values at negative integers of abelian L-functions over totally real fields."],
  Del71: ["Deligne 解释如何用 ℓ 进 Galois 表示记录模形式的算术信息。", "Deligne explains how ℓ-adic Galois representations record arithmetic information from modular forms."],
  Del73: ["这里研究 L 函数函数方程中的常数。比较正规化时，这些因子的选择会影响公式。", "This studies the constants in functional equations of L-functions. Their conventions matter when comparing normalizations."],
  Dir37: ["Dirichlet 用特征分离同余类，证明与模数互素的等差数列中有无穷多个素数。", "Dirichlet uses characters to separate residue classes and proves infinitude of primes in progressions coprime to their modulus."],
  FC90: ["本书研究阿贝尔簇的退化，为处理模空间边界附近的几何提供背景。", "This book studies degenerations of abelian varieties and gives background on the geometry near moduli-space boundaries."],
  FW79: ["Ferrero–Washington 定理说明阿贝尔数域的分圆塔具有消失的 Iwasawa μ 不变量。", "Ferrero and Washington prove vanishing of the Iwasawa μ-invariant for abelian number fields."],
  Far11: ["文章研究 p 可除群上挠点的典范滤过，借此分层描述这些挠点。", "This studies a canonical filtration of torsion points on p-divisible groups."],
  Fon94: ["Fontaine 描述潜在半稳定的 ℓ 进表示，为识别来自几何的局部表示提供语言。", "Fontaine describes potentially semistable ℓ-adic representations, supplying language for local representations arising from geometry."],
  GGP12: ["作者研究把经典群表示限制到较小群时的重数，并将其同局部根数和中心 L 值联系。", "The authors study multiplicities on restriction to smaller classical groups and their relation to local root numbers and central L-values."],
  GK75: ["文章研究局部域上的一般线性群表示，提供局部表示论的材料。", "This studies representations of general linear groups over a local field."],
  GQT14: ["正则化 Siegel–Weil 公式和 Rallis 内积公式把 theta 提升的内积同特殊 L 值联系起来。", "The regularized Siegel–Weil and Rallis inner product formulas connect inner products of theta lifts with special L-values."],
  GS88: ["Gillet 与 Soulé 研究线丛的算术正性。其截面的大小同时携带几何与数论信息。", "Gillet and Soulé study arithmetic ampleness, where the sizes of sections carry both geometric and arithmetic information."],
  Gan23: ["这篇综述介绍 theta 对应怎样在两个群的自守形式之间传递信息。", "This survey explains how the theta correspondence transfers information between automorphic forms on two groups."],
  Gra84: ["Grayson 利用半稳定性组织约化理论，讨论怎样分辨格的不同增长方向。", "Grayson uses semistability to organize reduction theory and distinguish directions of different growth in lattices."],
  Gro78: ["Gross 研究阿贝尔积分的周期，并把它们与 Chowla–Selberg 公式联系起来。", "Gross studies periods of abelian integrals and their relation to the Chowla–Selberg formula."],
  Gro99: ["Gross 的代数模形式框架把某些定群上的自守形式放进有限维空间。", "Gross’s algebraic modular forms place automorphic forms on certain definite groups in finite-dimensional spaces."],
  Gui48: ["Guinand 的求和公式在素数计数数据和零点数据之间作转换。", "Guinand’s summation formula passes between data about primes and data about zeros."],
  HN75: ["Harder–Narasimhan 滤过按斜率把向量丛分层，用来描述稳定性的差异。", "The Harder–Narasimhan filtration separates a vector bundle by slopes, describing the different levels of stability."],
  HT01: ["Harris 与 Taylor 从 Shimura 簇的几何及上同调中研究表示之间的对应。", "Harris and Taylor study correspondences of representations through the geometry and cohomology of Shimura varieties."],
  Had96: ["Hadamard 研究 ζ 函数零点的分布及其对素数计数的影响。", "Hadamard studies the distribution of zeta zeros and its consequences for the distribution of primes."],
  Hid81: ["Hida 研究尖点形式之间的同余，以及这些同余与相应特殊值的联系。", "Hida studies congruences between cusp forms and their relation to special values of the associated zeta functions."],
  Hir64: ["Hironaka 在特征零情形通过消解奇点把奇异几何化为光滑几何。", "Hironaka’s resolution of singularities replaces singular varieties by smooth models in characteristic zero."],
  How79: ["Howe 说明 theta 级数与不变量理论之间的关系。", "Howe develops the connection between theta series and invariant theory."],
  IMS09: ["文章研究 Dirichlet L 函数在 s=1 处的对数导数，这是把 L 函数与加权素数和相联系的量。", "This studies logarithmic derivatives of Dirichlet L-functions at s=1, quantities connecting L-functions with weighted prime sums."],
  Iwa59: ["Iwasawa 研究沿无穷 Γ 扩张逐层变化的数域算术。", "Iwasawa studies how arithmetic changes up an infinite Γ-extension of number fields."],
  JS81a: ["这是 Jacquet–Shalika 以 Euler 乘积研究自守表示分类的第一部分。", "This is the first part of Jacquet and Shalika’s use of Euler products in classifying automorphic representations."],
  JS81b: ["这是 Jacquet–Shalika 以 Euler 乘积研究自守形式分类的第二部分。", "This is the second part of Jacquet and Shalika’s treatment of classification through Euler products."],
  Kaw82: ["Kawamata 推广了一类消失定理，使某些高次上同调群在正性条件下消失。", "Kawamata generalizes a vanishing theorem that forces certain higher cohomology groups to vanish under positivity hypotheses."],
  Kol90: ["Kolyvagin 的 Euler 系统把不同层上的上同调类组织起来，以此限制 Selmer 群。", "Kolyvagin’s Euler systems organize cohomology classes across levels to constrain Selmer groups."],
  Kot92: ["Kottwitz 研究附着于某些 Shimura 簇的 ℓ 进表示。", "Kottwitz studies ℓ-adic representations associated with certain Shimura varieties."],
  Kud84: ["Kudla 的 seesaw 对把两对对偶群放在一起，使同一个配对能从两侧计算。", "Kudla’s seesaw pairs arrange two dual pairs so that a pairing can be evaluated from either side."],
  Kud94: ["文章研究对偶群上的亚辛覆盖何时可以分裂，为具体写出 theta 对应提供结构。", "This studies splittings of metaplectic covers over dual pairs, part of the structure behind explicit theta correspondence."],
  Lan05: ["Landau 研究切比雪夫型符号问题。沿此条目可追溯单边估计的解析背景。", "Landau studies a Chebyshev-type sign problem, part of the analytic background to one-sided estimates."],
  Lic73: ["Lichtenbaum 讨论 ζ 特殊值、 étale 上同调和代数 K 理论之间的联系。", "Lichtenbaum discusses relations among special zeta values, étale cohomology and algebraic K-theory."],
  MV07: ["这是经典乘法数论教材，可查 Dirichlet 特征、L 函数和素数计数所用的解析工具。", "This text in classical multiplicative number theory gives background on Dirichlet characters, L-functions and analytic prime counting."],
  MW89: ["作者研究一般线性群的剩余谱，也就是从 Eisenstein 级数的留数得到的自守谱。", "The authors study the residual spectrum of general linear groups, arising from residues of Eisenstein series."],
  Maz89: ["Mazur 的形变理论研究给定剩余 Galois 表示能怎样提升，提供描述同余的语言。", "Mazur’s deformation theory studies lifts of a fixed residual Galois representation and supplies language for congruences."],
  Mes72: ["Messing 用晶体描述 Barsotti–Tate 群，并讨论它们与阿贝尔概形的关系。", "Messing uses crystals to describe Barsotti–Tate groups and studies applications to abelian schemes."],
  Poi67: ["这部研讨班文集研究有限模的 Galois 上同调，是追溯 Poitou–Tate 局部–整体对偶的来源之一。", "This seminar volume on Galois cohomology of finite modules is one source for Poitou–Tate local–global duality."],
  Ral87: ["Rallis 研究振子表示和 L 函数，给出把 theta 提升的内积联系到 L 值的理论背景。", "Rallis studies the oscillator representation and L-functions, giving background for the relation between inner products of theta lifts and L-values."],
  Rie59: ["Riemann 把研究一个界以下有多少素数的问题同 ζ 函数的复零点联系起来。", "Riemann relates the number of primes below a given bound to the complex zeros of the zeta function."],
  Rub91: ["Rubin 解释 Kolyvagin 的 Gauss 和系统，说明如何组织一族相容的算术元素。", "Rubin explains Kolyvagin’s system of Gauss sums and the organization of compatible arithmetic elements."],
  SS42: ["Salem 与 Spencer 构造不含三项等差数列的整数集合，是后续稠密构造的早期来源。", "Salem and Spencer construct sets of integers with no three-term arithmetic progression, an early source for later dense constructions."],
  ST61: ["这本书建立阿贝尔簇复乘理论，解释特定代数结构如何控制周期与数域上的作用。", "This book develops complex multiplication of abelian varieties and the arithmetic actions associated with that extra algebraic structure."],
  Sch13: ["Scholze 研究 p 进域上一般线性群的局部 Langlands 对应。", "Scholze studies the local Langlands correspondence for general linear groups over p-adic fields."],
  Sch73: ["Schmidt 研究 Stepanov 的方法，用代数约束控制有限域上的点数。", "Schmidt studies Stepanov’s method of controlling point counts over finite fields through algebraic constraints."],
  Seg59: ["Segal 研究无穷自由度动力系统的数学基础，为振子表示的背景提供材料。", "Segal studies mathematical foundations for dynamical systems with infinitely many degrees of freedom, background for the oscillator representation."],
  Seg63: ["Segal 研究局部紧阿贝尔群上的算子变换与辛自同构。", "Segal studies operator transforms and symplectic automorphisms over locally compact abelian groups."],
  Sha62: ["Shale 研究自由玻色场的线性对称性，涉及量子表示中如何实现这些变换。", "Shale studies linear symmetries of free boson fields and their implementation in a quantum representation."],
  Shi11: ["Shin 从紧 Shimura 簇中构造 Galois 表示，把自守数据同上同调里的 Galois 作用联系起来。", "Shin constructs Galois representations from compact Shimura varieties, connecting automorphic data to Galois action on cohomology."],
  Shi79: ["Shimura 研究自守形式同阿贝尔簇的周期之间的关系。", "Shimura studies the relationship between automorphic forms and periods of abelian varieties."],
  Sie35: ["Siegel 从解析角度研究二次型，这是后来表示数与 theta 级数理论的来源。", "Siegel takes an analytic approach to quadratic forms, a source for the theory of representation numbers and theta series."],
  Siu93: ["Siu 给出 Matsusaka 大定理的有效形式，讨论多高的正线丛幂能给出嵌入。", "Siu gives an effective form of Matsusaka’s big theorem, addressing which powers of a positive line bundle give an embedding."],
  Sou03: ["Soulé 给代数整数的 K 群中的挠部分建立数值上界。", "Soulé gives a numerical bound for the torsion in the K-theory of algebraic integers."],
  Ste69: ["Stepanov 研究有限素域上超椭圆曲线的点数，发展了以辅助函数估计点数的方法。", "Stepanov studies point counts of hyperelliptic curves over a finite prime field through auxiliary functions."],
  Sti90: ["Stickelberger 研究分圆算术，为后来用群环元素控制类群提供来源。", "Stickelberger studies cyclotomic arithmetic, a source for later use of group-ring elements to control class groups."],
  Stu76: ["Stuhler 研究二次型的约化理论。这提供了比较不同方向上格的大小的背景。", "Stuhler studies reduction theory for quadratic forms, background for comparing the sizes of a lattice in different directions."],
  TW95: ["Taylor 与 Wiles 研究 Hecke 代数的环论，联系模形式的同余与 Galois 表示的形变。", "Taylor and Wiles study the ring theory of Hecke algebras, relating congruences of modular forms to deformations of Galois representations."],
  TY07: ["Taylor 与 Yoshida 比较局部和整体 Langlands 对应给出的数据。", "Taylor and Yoshida compare the data supplied by local and global Langlands correspondences."],
  Tat63: ["Tate 的数域 Galois 上同调对偶定理解释如何把全局类和各局部条件联系起来。", "Tate’s duality theorems for Galois cohomology over number fields connect global classes with local conditions."],
  Tur49: ["Turán 发展幂和方法，用一组幂次中的下界来应对振荡项之间的抵消。", "Turán develops the power-sum method, seeking a lower bound among several powers despite cancellation among oscillating terms."],
  Tur50: ["Turán 把幂和思路用于素数公式的余项，提供笔记中区间检测法的历史背景。", "Turán applies power sums to the remainder in a prime-number formula, background for the window-detection method in Zhang’s note."],
  Vie82: ["这篇文章讨论几何中的消失定理，用来理解何时高次上同调项可以去掉。", "This paper discusses geometric vanishing theorems, addressing when higher cohomology terms disappear."],
  Was97: ["这本书系统介绍由单位根生成的分圆域及其类群和特征。", "This text introduces cyclotomic fields generated by roots of unity, their class groups and their characters."],
  Wei05: ["Weissauer 研究四维 Galois 表示，是理解高维自守表示算术信息的一处参考。", "Weissauer studies four-dimensional Galois representations, background for arithmetic information attached to higher-dimensional automorphic representations."],
  Wei52: ["Weil 的显式公式把对素数幂的求和与对零点的求和联系起来。", "Weil’s explicit formulas connect sums over prime powers with sums over zeros."],
  Wei64: ["Weil 构造一类酉算子的表示，后来的 theta 对应以这个 Weil 表示为基础。", "Weil constructs a representation by unitary operators underlying the later theta correspondence."],
  Wei72: ["Weil 进一步讨论数论中的显式公式，比较素数侧与零点侧的分布。", "Weil develops explicit formulas in number theory, comparing distributions on the prime and zero sides."],
  Wei76: ["Weil 研究阿贝尔积分的周期，为辨认行列式估计中的周期因子提供背景。", "Weil studies periods of abelian integrals, background for identifying period factors in the determinant comparison."],
  Wey46: ["Weyl 的经典群教材讲解不变量和表示，是阅读群作用下张量与行列式的背景。", "Weyl’s text on classical groups develops invariants and representations, background for tensors and determinants under group actions."],
  Wil95: ["Wiles 借助 Galois 表示与 Hecke 代数研究模性。文献线可由此回看同余与形变方法的一处经典来源。", "Wiles studies modularity through Galois representations and Hecke algebras, a classical source on congruence and deformation methods."],
  Zha95: ["张寿武研究算术簇上的正线丛。文中的结果把算术交数、截面计数和小截面的存在联系起来。", "Shouwu Zhang studies positive line bundles on arithmetic varieties, connecting arithmetic intersection numbers with counts and existence of small sections."],
  dlVP96: ["de la Vallée Poussin 对素数分布的解析研究是素数定理的经典来源。", "De la Vallée Poussin’s analytic study of prime distribution is a classical source for the prime number theorem."],
  vH51: ["van Hove 研究变换群的酉表示，属于辛对称如何由算子实现的历史背景。", "Van Hove studies unitary representations of transformation groups, part of the historical background on how operators implement symplectic symmetries."],
};

const otherRecords = {
  Har26a: ["Michael Harris 在随笔中讨论数学共同体怎样交换成果与认可。它属于笔记的写作背景。", "Michael Harris discusses how mathematical communities exchange work and recognition. This supplies context for the note’s framing."],
  Har26b: ["Michael Harris 的评论讨论数学工作在自动化时代的分工。可从这里了解笔记序言的讨论背景。", "Michael Harris comments on the division of mathematical labor in an age of automation. This gives context for the note’s introduction."],
  Hen00: ["Henniart 证明 p 进域上一般线性群的局部 Langlands 对应，把局部表示同 Galois 侧参数联系起来。", "Henniart proves the local Langlands correspondence for general linear groups over a p-adic field, matching representations with Galois-side parameters."],
  Lea26: ["Lean 和 Mathlib 社区的核验公告说明形式化结果及其检查背景。", "This announcement from the Lean and Mathlib communities describes the formal verification and its context."],
  Mas26: ["这份草稿是有关素数问题的另一项工作。它出现在 Zhang 笔记的背景材料中。", "This draft is a separate work on primes included in the background material of Zhang’s note."],
  Mor09: ["Moriwaki 证明算术体积的连续性，讨论几何数据小幅改变时截面增长量怎样随之变化。", "Moriwaki studies continuity of arithmetic volumes, controlling changes in growth of sections as the geometric data vary."],
  Mum77: ["Mumford 把 Hirzebruch 比例定理推广到非紧情形，为比较几何量提供来源。", "Mumford extends Hirzebruch’s proportionality theorem to the noncompact setting, giving a source for comparing geometric quantities."],
  Nad90: ["Nadel 研究乘子理想层及其与 Kähler–Einstein 度量的关系。", "Nadel studies multiplier ideal sheaves and their relation to Kähler–Einstein metrics."],
  Pil84: ["Piltz 研究等差数列中的素数密度，是 Dirichlet L 函数零点问题的早期文献。", "Piltz studies the frequency of primes in arithmetic progressions, an early reference in the history of zeros of Dirichlet L-functions."],
  Sta26: ["这篇材料研究实二次域上的 Stark 单位与互反律。", "This work concerns Stark units in real quadratic fields and reciprocity laws."],
  Sut26: ["Sutherland 汇集了 Lean 证明的核验文件。查看文件时需注意它们对应的证明版本。", "Sutherland collects verification files for the Lean proof. The particular edition matters when interpreting those records."],
  "zhang-note": ["Robin Zhang 在这份笔记中重建了论证的数学来路，说明它沿用哪些思想，并标出文献。沿本节点的章节与页码，可以对回 Zhang 本人的叙述。", "Robin Zhang reconstructs the mathematical provenance of the argument, tracing ideas and naming their sources. The linked sections and page numbers take you back to Zhang’s own account."],
  sernau: ["这是较早的可读 Lean 版本。适合追溯证明结构的变化，链接固定在该版本的提交上。", "This earlier readable edition is useful for tracing how the proof was organized. The link pins that edition’s commit."],
  "mit-short": ["这里保存较早可读 Lean 版本的独立核验材料，供读者按版本检查内核记录。", "These are independent verification materials for the earlier readable Lean edition; the revision identifies which kernel records apply."],
  clay: ["Clay 数学研究所的页面给出千禧年难题的公共背景，其中包括经典黎曼猜想。", "The Clay Mathematics Institute page places the classical Riemann hypothesis among the Millennium Prize Problems."],
  polymath: ["这篇讨论文章是公开合作梳理论证的入口，供追踪读者提出的问题和后续解释。", "This discussion is an entry point to a public collaborative reading of the argument and the questions raised by its readers."],
};

// Long-tail file descriptions combine the repository’s own topic for the
// individual file with the concrete role of its area and an actual connection.
const areas = {
  Reduction:["从算术估计推到零点结论","the reduction from arithmetic estimates to nonvanishing"],
  Derivatives:["从 theta 函数的导数读取局部整除因子","divisibility of derivatives of theta functions"],
  UpperBound:["用复合提升给协体积建立上界","upper bounds from composite lifts"],
  Spanning:["用矩估计保证足够多的独立方向","spanning estimates via moments"],
  Determinant:["从扭曲与周期估计行列式","determinant estimates from twists and periods"],
  OneLift:["计算单次提升对大小与周期的影响","the size and periods of a single lift"],
  Congruences:["从同余与 Selmer 群估计投影分母","congruences, Selmer groups and projection denominators"],
  Appendix:["酉群离散系列表示的补充计算","supplementary calculations for discrete-series representations"],
  Adelic:["阿代尔上的自守形式和酉群","adelic automorphic forms and unitary groups"],
  Analytic:["解析数论里的素数和、变换与零点","analytic number theory of primes, transforms and zeros"],
  CM:["复乘与 theta 函数","complex multiplication and theta functions"],
  ClassField:["类域论中的互反律与 Galois 上同调","reciprocity and Galois cohomology in class field theory"],
  Cohomology:["概形上同调及其上的作用","cohomology of schemes and actions on it"],
  Cyclotomic:["分圆域及其算术","cyclotomic fields and their arithmetic"],
  DiscreteSeries:["酉群的离散系列表示","discrete-series representations of unitary groups"],
  GLn:["一般线性群的多项式表示","polynomial representations of general linear groups"],
  GaloisRep:["附着于自守数据的 Galois 表示","Galois representations attached to automorphic data"],
  General:["证明复用的基础数学工具","reusable mathematical infrastructure"],
  LocalGL:["有限域或局部域上一般线性群的表示","general linear groups over finite or local fields"],
  PadicComparison:["比较不同 p 进上同调理论","comparison theorems between p-adic cohomology theories"],
  PadicHodge:["p 进 Hodge 理论与表示的局部条件","p-adic Hodge theory and local conditions on representations"],
  Shimura:["阿贝尔簇的模空间与 Shimura 簇","moduli of abelian varieties and Shimura varieties"],
  SiegelWeil:["Siegel–Weil 与 Rallis 公式中的积分与 L 值","integrals and L-values in the Siegel–Weil and Rallis formulas"],
  Weil:["Weil 表示与 theta 提升","the Weil representation and theta lifts"],
  Speed:["Lean 证明的计算辅助","computational support for Lean proofs"],
  Base:["仓库所用的基本约定","shared conventions of the formalization"],
  Algebra:["代数结构及其运算","algebraic structures and operations"],
  AlgebraicGeometry:["代数几何中的概形与态射","schemes and morphisms in algebraic geometry"],
  AlgebraicTopology:["代数拓扑","algebraic topology"],
  Analysis:["分析中的函数、级数和极限","functions, series and limits in analysis"],
  CategoryTheory:["范畴和函子","categories and functors"],
  Combinatorics:["组合结构与计数","combinatorial structures and counting"],
  Data:["Lean 中的基本数学对象与数据类型","basic mathematical objects and data types in Lean"],
  Dynamics:["动力系统与迭代","dynamics and iteration"],
  FieldTheory:["域及其扩张","fields and their extensions"],
  Geometry:["几何结构","geometric structures"],
  GroupTheory:["群、子群及群作用","groups, subgroups and group actions"],
  LinearAlgebra:["线性映射、向量空间与模","linear maps, vector spaces and modules"],
  MeasureTheory:["测度与积分","measures and integration"],
  NumberTheory:["素数、数域和算术函数","primes, number fields and arithmetic functions"],
  Order:["序关系与格","order relations and lattices"],
  Probability:["概率论与随机变量","probability and random variables"],
  RepresentationTheory:["用线性作用表示代数对象","representations by linear actions"],
  RingTheory:["环、理想及整性","rings, ideals and integrality"],
  Tactic:["Lean 证明自动化","Lean proof automation"],
  Topology:["拓扑与连续性","topology and continuity"],
};

const bibliographicStates = {
  "compared, place confirmed":["仓库已对照原文，确认了定位。", "The repository checked the source and confirmed the locator."],
  "place confirmed at second hand":["仓库通过间接资料核对了定位。", "The repository corroborated the locator through a secondary source."],
  "work found, no place given":["仓库找到了这部作品，记录只定位到整部作品。", "The repository located the work and gives a work-level citation."],
  "not compared, no place given":["仓库记录了这项引文，具体位置仍待核对。", "The repository records the citation; its exact location remains to be checked."],
};

const localName = name => name.split("/").at(-1);

// These subdirectories partition the formalization by mathematical operation.
// A reader can place a technical filename even without reading its English title.
const subtopics = {
  Adeles:"把数域在各个地方的完成放进同一个阿代尔对象",
  AutomorphicForms:"描述阿代尔群上的自守形式及其变换性质",
  Hecke:"计算 Hecke 算子在自守形式上的作用",
  QuotientMeasure:"把群上的测度传到商空间并进行积分",
  TraceFormula:"比较算子的迹与群上共轭类的贡献",
  Unitary:"描述 Hermitian 空间的酉群及其局部结构",
  Witt:"利用等距延拓和分解研究二次型与 Hermitian 空间",
  PrimeNumberTheorem:"控制同余类中的素数计数误差",
  FormalGroup:"在单位元附近用形式级数描述曲线的群运算",
  Integrality:"判断 theta 展开系数在有限位上的整性",
  Sigma:"用格上的 sigma、theta 函数描述椭圆函数",
  Avatar:"把代数 Hecke 特征写成 ℓ 进特征",
  GaloisCohomology:"用上同调类描述连续 Galois 作用",
  GreenbergWiles:"把 Selmer 群的整体计数与局部条件联系起来",
  HeckeCharacter:"描述数域上的 Hecke 特征及其限制",
  HeckeL:"处理 Hecke 特征对应的 L 函数",
  LocalDuality:"在局部域上将上同调群与其对偶配对",
  Places:"比较不同素点和嵌入上的局部信息",
  Etale:"用 étale 上同调记录几何对象的算术信息",
  Hodge:"处理几何上同调的 Hodge 结构",
  Kolyvagin:"把一族相容的上同调类用于算术群的估计",
  Stickelberger:"用群环中的 Stickelberger 元素处理分圆算术",
  Bessel:"计算限制表示时出现的 Bessel 型模型或周期",
  Bruhat:"用 Bruhat 分解把群的计算拆到不同分块",
  Haar:"给群上的积分固定 Haar 测度",
  Holomorphic:"描述全纯离散系列表示中的向量与作用",
  Theta:"研究借助 theta 核得到的表示",
  SchurModule:"用 Schur 模组织一般线性群的多项式表示",
  BaseChange:"比较扩域前后的表示及其数据",
  LocalGlobal:"检查局部表示的数据怎样与整体表示对应",
  Pseudocharacter:"用迹等特征数据记录表示的信息",
  TaylorWiles:"用辅助素点与形变方法研究 Galois 表示",
  WeightCongruence:"比较不同权重对应的表示同余",
  Crystalline:"处理表示在 p 进位置的晶体性",
  CrystallineFrobenius:"比较晶体上同调上的 Frobenius 作用",
  HodgeTate:"从 Hodge–Tate 比较中读出权重",
  BlochKato:"用 Bloch–Kato 局部条件筛选上同调类",
  Kisin:"用 Kisin 模描述适当的局部 Galois 表示",
  PeriodRings:"用周期环比较表示与线性代数数据",
  TateSen:"控制无穷扩张中的 p 进 Galois 作用",
  AbelianScheme:"处理阿贝尔概形及其上的几何结构",
  Deformation:"追踪几何对象在微小变形下的变化",
  Eigenspace:"按算子本征值分解上同调空间",
  HeckeTower:"比较不同层数及 Hecke 对应上的几何数据",
  IntegralModel:"把定义在数域上的几何对象延伸到整模型",
  ThetaModuli:"将 theta 结构组织成模空间",
  Uniformisation:"借助一致化描述几何空间",
  RallisInner:"把 theta 提升的内积和特殊 L 值联系起来",
  DualPair:"描述同一个辛群中互为对偶的一对群",
  Fock:"用 Fock 模型具体实现 Weil 表示",
  Lift:"借助 theta 核在一对群之间提升形式",
  Periods:"沿子群积分以提取自守形式的周期",
  Seesaw:"把配对中的提升移到另一侧以比较两种积分",
  FirstOrder:"从一阶同余中提取上同调类并控制投影分母",
  GaloisRepresentations:"把自守本征数据同附着的 Galois 表示配对",
  Lifting:"在整系数或较高精度下提升受局部条件限制的类",
  LocalLoss:"估算从整体上同调类限制到局部后付出的代价",
  Selmer:"对整体上同调类施加逐素点的局部条件",
  Divisibility:"从 theta 导数的展开式提取可整除因子",
  Vacuum:"控制所选 theta 向量、导数及其整性",
  AuxiliaryForms:"构造用于比较下界的辅助形式",
  Chain:"把复合提升的体积拆成各级提升的体积",
  Twist:"比较扭曲前后周期、L 值或行列式的变化",
  FalseLifts:"分离与所需提升不同的分量",
  HeckeValues:"检查提升中出现的 Hecke 本征值",
  LiftVolumeHeight:"估算提升的体积与高度",
  Lattices:"比较有限位的整结构与无穷位的几何大小",
  Zeros:"把素数计数的余量同 L 函数的零点联系起来",
  Frames:"用有限向量族分解范数和内积",
  SecondMoment:"通过平方平均控制像空间集中在哪些方向",
  Unfolding:"将商空间上的积分展开成可逐项计算的表达式",
  ElementaryDivisors:"用初等因子记录格之间的整除性",
};

// Match declarations in code only. A module overview may itself start a line
// with words such as "class of..." or quote an example lemma inside a doc block.
function firstDeclaration(source) {
  let depth = 0;
  for (const line of source.split("\n")) {
    let code = "";
    for (let i=0; i<line.length; i++) {
      const pair=line.slice(i,i+2);
      if (pair==="/-") { depth++; i++; }
      else if (depth && pair==="-/") { depth--; i++; }
      else if (!depth && pair==="--") break;
      else if (!depth) code+=line[i];
    }
    const match=code.match(/^(?:(?:protected|noncomputable|public)\s+)*(?:lemma|theorem|def|abbrev|structure|class)\s+([\p{L}_][\p{L}\p{N}_.'₀-₉]*)/u);
    if (match) return match[1];
  }
}

const externalFiles = {
  Mathlib: ["这是 Lean 数学库的总入口。Statements 用一次 import 引入 Mathlib 的数学定义，然后用其中的 ζ 函数与 Dirichlet L 函数表述零点条件。", "This is the umbrella module for the Lean mathematics library. Statements imports it and uses Mathlib’s zeta function and Dirichlet L-functions to express the conditions on zeros."],
  "Aesop/BuiltinRules":["这里收集 Aesop 证明搜索自带的规则。","This collects built-in rules for Aesop’s proof search."],
  "Aesop/Frontend/Attribute":["这个文件处理 Aesop 的属性标记，用来把证明规则登记给搜索器。","This handles Aesop attributes, which register proof rules for the search procedure."],
  "Aesop/Frontend/Tactic":["这里提供在 Lean 证明中调用 Aesop 搜索的策略接口。","This provides the tactic interface for invoking Aesop search inside a Lean proof."],
  "Aesop/Main":["这是 Aesop 证明搜索工具的主模块。Aesop 会尝试组合已有规则来填补证明步骤。","This is the main module of the Aesop proof-search tool, which tries to combine existing rules to fill a proof step."],
  "Std/Internal/Order/Automation":["这是 Lean 标准库中处理序关系的自动化工具。","This is Lean standard-library automation for reasoning about order relations."],
  "Std/Tactic/BVDecide/Normalize/BitVec":["这是 bv_decide 的位向量正规化工具。它把位向量表达式整理为判定过程使用的形式。","This component of bv_decide normalizes bit-vector expressions for its decision procedure."],
  "Std/Tactic/BVDecide/Normalize/Bool":["这是 bv_decide 的布尔表达式正规化工具，供后续判定使用。","This component of bv_decide normalizes Boolean expressions for its decision procedure."],
  "Std/Tactic/BVDecide/Normalize/Prop":["这是 bv_decide 处理命题时使用的正规化工具。","This component of bv_decide normalizes propositions for its decision procedure."],
};

// More specific subjects than a library's top-level Analysis or Algebra area.
const librarySubjects = {
  Matrix:["矩阵的运算与性质","matrix operations and their properties"],
  MvPolynomial:["多元多项式","multivariate polynomials"], Polynomial:["多项式","polynomials"],
  PowerSeries:["形式幂级数","formal power series"], MvPowerSeries:["多元形式幂级数","multivariate formal power series"],
  CStarAlgebra:["C* 代数","C*-algebras"], NumberField:["数域算术","the arithmetic of number fields"],
  Padics:["p 进数","p-adic numbers"], DirichletCharacter:["Dirichlet 特征","Dirichlet characters"],
  LSeries:["L 级数","L-series"], InnerProductSpace:["内积空间","inner product spaces"],
  Fourier:["Fourier 分析","Fourier analysis"], SpecialFunctions:["特殊函数","special functions"],
  Meromorphic:["亚纯函数及其零极点","meromorphic functions and their zeros and poles"],
  Calculus:["微分与导数","differentiation"], Homology:["同调","homology"],
  WittVector:["Witt 向量","Witt vectors"], Valuation:["赋值及其算术性质","valuations and their arithmetic properties"],
  DedekindDomain:["Dedekind 整环","Dedekind domains"], AdicCompletion:["按理想作完备化","completion with respect to an ideal"],
  Perfectoid:["perfectoid 理论","perfectoid theory"], Cyclotomic:["分圆算术","cyclotomic arithmetic"],
  RootsOfUnity:["单位根","roots of unity"], TensorProduct:["张量积","tensor products"],
  ModularForms:["模形式","modular forms"], NormNum:["数值等式的自动化证明","automated proofs of numerical identities"],
};

function moduleReading(node, connections, nodes, sources) {
  if (featuredModules[node.name]) return featuredModules[node.name];
  const [pkg, group] = node.name.split("/");
  const topic = areas[group] || (pkg === "Aesop" ? areas.Tactic : null);
  const declared = connections.find(e=>e.relation==="declared-in" && e.to===node.id);
  const importer = connections.find(e=>e.relation==="imports" && e.to===node.id && featuredModules[nodes.get(e.from).name])
    || connections.find(e=>e.relation==="imports" && e.to===node.id);
  if (node.kind==="external") {
    if (declared) {
      const n=nodes.get(declared.from);
      return [`「${n.title.zh}」的 Lean 定义来自这个 ${pkg} 模块。沿声明连线可查看引理在反射步骤中的调用位置。`,`This ${pkg} module defines “${n.title.en}”. Follow the declaration to its use in the reflection step.`];
    }
    const file = importer && nodes.get(importer.from).name;
    if (node.name==="Mathlib" && file==="Statements") return externalFiles.Mathlib;
    const subject=node.name.split("/").slice(2).reverse().map(part=>librarySubjects[part]).find(Boolean) || topic;
    const detail=externalFiles[node.name] || (subject
      ? [`这是 ${pkg} 中处理${subject[0]}的模块。`,`This ${pkg} module concerns ${subject[1]}.`]
      : [`这个模块来自外部依赖 ${pkg}。`,`This module comes from the external dependency ${pkg}.`]);
    if (!file) return [...detail];
    return [`${detail[0]}仓库里的 ${file.replaceAll("/",".")} 直接导入它。`,`${detail[1]} The repository module ${file.replaceAll("/",".")} imports it directly.`];
  }
  const source = sources.get(node.name);
  const title = node.title !== node.name ? node.title : source?.match(/^# (.+)$/m)?.[1] || localName(node.name);
  const heading=title.replace(/\. Its head has an overview of the theory\.$/, "").replaceAll("`","");
  const signature = source && firstDeclaration(source);
  const label = topic || ["形式化证明的基础结构","the formal proof’s supporting infrastructure"];
  const purpose = subtopics[node.name.split("/")[2]];
  const use = importer && nodes.get(importer.from).name;
  return [
    `${purpose ? `在「${label[0]}」这一部分，需要${purpose}。` : `这个文件属于「${label[0]}」部分。`}仓库给出的主题是 “${heading}”。${signature ? `可从声明 ${signature} 入手。` : ""}${use ? `文件 ${localName(use)} 会引入它。` : ""}`,
    `The repository describes this file as “${heading}” in its treatment of ${label[1]}.${signature ? ` One entry point is the declaration ${signature}.` : ""}${use ? ` The ${localName(use)} module imports it.` : ""}`,
  ];
}

function referenceReading(node, connections, nodes) {
  if (node.category==="lean-reference") {
    const citation=connections.find(e=>e.relation==="attributed" && e.to===node.id);
    const module=citation && nodes.get(citation.from);
    const status=bibliographicStates[node.state];
    if (!status) throw new Error("Unknown repository bibliography status: "+node.state);
    if (!module) return [`仓库书目收录这项引文。${status[0]}`, `This citation appears in the repository bibliography. ${status[1]}`];
    const subject=areas[module.name.split("/")[1]];
    return [
      `仓库在 ${localName(module.name)} 的背景文献中列出此作${subject ? `，该模块属于「${subject[0]}」` : ""}。${status[0]}`,
      `The repository lists this work in the bibliography of ${localName(module.name)}${subject ? `, a module on ${subject[1]}` : ""}. ${status[1]}`,
    ];
  }
  const reading=paperRoles[node.tag] || publicationSubjects[node.tag] || otherRecords[node.tag];
  if (!reading) throw new Error("Missing reading for publication "+node.tag);
  const cites=connections.filter(e=>e.relation==="cites" && e.to===node.id)
    .sort((a,b)=>Number(a.from==="period-strategy")-Number(b.from==="period-strategy") || nodes.get(a.from).order-nodes.get(b.from).order);
  if (!cites.length || node.tag==="Alp26") return [...reading];
  const [citation]=cites;
  const step=nodes.get(citation.from);
  const page=citation.details[0]?.match(/^p\. (\d+)/)?.[1];
  const loc=page ? [`第 ${page} 页`,`p. ${page}`] : [`§${step.section}`,`§${step.section}`];
  return [`${reading[0]}笔记${loc[0]}在「${step.title.zh}」这一步提到它。`,`${reading[1]} Zhang cites it on ${loc[1]} in the passage for “${step.title.en}”.`];
}

export function addContextReadings({nodes, links, sources}) {
  const adjacency = new Map();
  for (const e of links.values()) {
    for (const id of [e.from,e.to]) {
      if (!adjacency.has(id)) adjacency.set(id,[]);
      adjacency.get(id).push(e);
    }
  }
  for (const node of nodes.values()) {
    const edges=adjacency.get(node.id)||[];
    if (node.kind==="reference") node.explainer=referenceReading(node,edges,nodes);
    else if (node.kind==="lean" || node.kind==="external") node.explainer=moduleReading(node,edges,nodes,sources);
  }
}
