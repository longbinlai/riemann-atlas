# 黎曼证明图谱 · Riemann Proof Atlas

[English](README.md) · **简体中文**

[打开中文星图](https://longbinlai.github.io/riemann-atlas/?lang=zh)

中英双语的交互星图。六章、23 步由素数幂、自守周期和 Galois 同调走到临界线。在依赖图上单击选中步骤，双击进入这一步的定理与来源。键盘可用空格选中，Enter 进入。点星体继续追踪，点连线查看页码、论文或 Lean 源码行。路径导航可以回到刚才读过的星体。星图工具栏的半明圆菜单可调整星云浓度，选择会保存在当前浏览器。阅读室另有推导、版本核对和可检索的书目。

## 来源与核对

首页的「逐步推导」显示当前一步、直接前置与直接后续。点开前置会留下返回位置，在多层追溯中仍可回到原汇合点。打开证据后，顶栏保存主线位置。笔记、原始文献、Lean 声明与文件导入各有可切换的图层。使用 `?lang=zh&step=cancel` 可从三条输入汇合处开始，`view=overview` 打开 23 步全景。两种语言共用全部关系和位置。

节点导读由 `route-readings.mjs`、`declaration-readings.mjs`、`context-readings.mjs` 和已有的文献角色生成。各条主线边传递的数学信息保存在 `route-transitions.mjs`。构建会检查每个节点有双语导读、每条主线边有具体说明，再写入 NeuG。

- 感谢 Robin Zhang 的[初步笔记 v2](https://hexagonmath.org/2611.00809v2)。导览用原创中英文字解释笔记 §1–6，保留原文页码和书目。笔记原排版用 Gχ 表示单个修正和，用 𝒢ψ 表示式 (1.1) 的组合。
- [Lean 社区快照](https://github.com/leanprover-community/riemann-hypothesis/tree/884e2d0174803658e0acfbf795410576892d140f)用于模块、导入关系和声明行号。导览边表示推导层面的关系。代码边来自实际模块导入。两者均写入同一个 NeuG 图。
- 笔记和可读 Lean 版本在素数余量归一化、排除零点的准则、所用局部–整体相容性及数域参数上有具体差别。对照记录在对应步骤旁。形式化核验依照 [Lean 与 Mathlib 的声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)和 [MIT 的精简版核验文件](https://math.mit.edu/~drew/shortgrh/)。
- 文献按笔记的章节和页码关联。And82 的 Theorem 2.1 和 BLGGT14 的 §1 等原文位置保留在关系上。书目链接优先选原文、出版记录、存档或作者页。DOI 匹配依据 Crossref 的作者和题名元数据，能识别年份时也核对年份。待补直链的条目提供目录检索。Lean 引文保留仓库自行记录的核对状态。

## 构建与维护

需要 Node.js 20 或更新版本、Git、Poppler 的 `pdftotext`、Zstandard 的 `zstd`，以及 npm 上 NeuG 0.3.1 的对应平台包。

```bash
npm ci
npm run build
npm run preview
```

默认从 Hexagon 读取公开 PDF 第二版。用 `ATLAS_NOTE_PDF` 指定经过检查的本地附件时，构建会验证 SHA-256。修改 `reading.mjs` 更新步骤和 Lean 锚点，修改 `proof-details.mjs` 更新双语推导，修改 `sources.mjs` 与 `doi.json` 更新出处。固定 Lean 快照发生变化时应重核对模块、定理和按行索引的仓库引文。

构建用 [@neug-ai/neug@0.3.1](https://www.npmjs.com/package/@neug-ai/neug/v/0.3.1) 插入节点和边，再通过 Cypher 导出并逐项核对 `dist/graph.json`。GitHub Pages 将此快照作为静态文件提供给浏览器。要同时保留本机查询用的 NeuG 数据库，给构建设置 `ATLAS_GRAPH_DB`，目标应是一个尚未存在的目录。

```bash
ATLAS_GRAPH_DB=.work/atlas-db npm run build
node query.mjs .work/atlas-db 'MATCH (a:Entry)-[r:Link]->(b:Entry) WHERE a.id = "theta" RETURN r.relation, b.id ORDER BY r.relation, b.id'
```

图谱关系包括推导输入 `feeds`、模块导入 `imports`、笔记引用 `cites`、带编号的结果 `cites-result`、结果的原文 `published-in`、笔记中明确调用的结果 `used-in` 和仓库书目归属 `attributed`。导览及声明调用的箭头从输入指向使用它的结果。导入边从模块指向它的依赖。书目边从引文指向作品。

### Lean 证据

`npm run verify:ci` 使用已登录的 GitHub CLI、unzip 和 zstd 下载并验证固定提交的 Action 清单，检查源码树、Lake 清单、工具链、801 个模块记录和五个最终定理的公理日志，更新 `lean-ci.json`。随项目保存的 `evidence/New.Main.ltar` 来自上游 CI 缓存，其 SHA-256 与该提交清单中 New.Main 的条目一致。每次构建都会重新读取其中的 .ilean 语义索引，将两条零点反射证明的七个具名引用对回源码范围并生成 `compiler-reference`。依赖包中定义的位置按固定 Mathlib 和 TauCeti 提交引用。

`npm run verify:lean` 可离线重查编译器索引和对应源码范围，并核对五个出口声明在 `src/Main.lean`、`Challenge.lean` 中使用的命题。`term-dependency` 按本仓库固定快照的证明源码检查调用行。阅读室提供可复查的上游构建与公理日志，并注明 MIT 独立内核核验使用的版本。在已完成 Lake 构建的同一提交上，可以运行仓库原有的 `lake env lean scripts/PrintAxioms.lean` 重新输出五个定理的公理。

## GitHub Pages

[中文星图](https://longbinlai.github.io/riemann-atlas/?lang=zh) · [English atlas](https://longbinlai.github.io/riemann-atlas/?lang=en) · [NeuG on GitHub](https://github.com/alibaba/neug)

独立仓库使用 GitHub Actions 部署。推送 main 时工作流将 web/ 和 snapshot/ 中已核验的图数据与标志组合成静态站点。修改图谱内容后运行 `npm run snapshot`，连同生成的数据一起提交。构建自动获取固定版本的 Lean 源码，也可以用 `ATLAS_LEAN_REPO` 指定已有的本地克隆。

「上一步」返回实际访问过的星图位置。「全图起点」从任一图层返回第 1 步并显示 23 步全景。独立打开的深链接也支持返回所在步骤。

## 图像

[NeuG 官方标志](https://github.com/alibaba/neug/blob/main/img/neug-logo-dark.png)显示在 Powered by NeuG 区域。[LMFDB](https://www.lmfdb.org/zeros/zeta/)提供零点纵坐标。背景插画 `web/critical-spectrum.webp` 由内置 ImageGen 生成。提示为在近黑深蓝空间中用冰白竖轴穿过细密轨道与靛紫、薄荷青色电离云，为数学坐标图提供无文字、无刻度的背景。

星图首页的低对比度背景 `web/deep-field.webp` 同样由 ImageGen 生成。交互星体、位置、箭头和轨迹由 SVG 按 NeuG 的节点和边绘制。
