# 从 PRD 到可对照原型的工作流 / From PRD to a linked prototype

版本 v0.1 · 2026-12-10

## 中文

来源：[珍冰兔《AI时代，产品经理的PRD长什么样》](https://www.xiaohongshu.com/discovery/item/6af68f820000000025010456)。视频约 4 分 15 秒。本整理基于视频画面和烧录字幕的抽帧 OCR，并结合关键画面核对；不是完整音频逐字稿。以下为意译，时间段为近似定位。没有获取作者群内的原始模板或 Skill。

### 视频讲了什么

| 时间 | 作者的方法 | 解决的问题 |
|---|---|---|
| 00:12–00:45 | 作者在 AI 创业团队承担 Chief of Staff 与产品工作，团队仍然有明确分工。 | 使用 AI 不等于产品经理独自承担所有生产开发。 |
| 00:49–01:24 | 第一阶段：传统 PRD，AI 辅助文字；另配手绘流程图和简单原型。 | 文档与界面分散，研发需要反复对齐细节。 |
| 01:25–02:22 | 第二阶段：从已有线上产品的前端出发，在隔离的仓库里修改可交互高保真原型；GitHub 保存 PRD 与 dev spec 两份文档。 | PRD 讲用户场景与业务要求，dev spec 讲实现；通过真实交互减少文字歧义。 |
| 02:23–02:54 | 录制约 3–5 分钟的原型讲解，解释逻辑，供同事异步回看；作者将它作为可选补充。 | 远程协作、跨时区、重复口头解释。 |
| 02:57–04:00 | 第三阶段：左侧可操作原型，右侧 PRD、开发说明、页面设计和修改记录；有版本、新增/改动标记、定位到界面的入口，以及“复制本章给 AI”。 | 让文档、对应界面和交付上下文可以同时查看；多人产品修改可像代码一样合并。 |
| 04:03–04:15 | 适应快速迭代的团队，用结构化、可视化、可执行的内容沟通。 | 降低交接成本，而不是为了增加文档数量。 |

### 怎么写 PRD

先写清楚一个用户在什么情境下要完成什么，以及什么算完成。每个需求章节对应具体页面/区域：进入条件、可见内容、用户动作、系统反馈、异常和验收标准。PRD 保留业务意义，技术实现放 dev spec。作者展示的双文档和同屏定位是核心；稳定需求编号、状态表和验收映射是本次补充的方法。

例如我们项目的“扫描”不能只写“用户扫码后播种”。应分别定义：机器二维码/NFC 用来打开当前活动与已批准地块；土地扫描用来记录所选地块的空间形态，发生在领种、导航之后。扫描不能自行判断土地适不适合种植，扫描成功也不等于完成播种。

### 怎么快速设计软件

1. 固定本轮核心闭环和不做的内容，用一条成功路径开始。
2. 有已有产品时复用前端与现有组件；我们的新产品先建立轻量视觉规则与屏幕结构。
3. 把主流程做成能点的原型，再补关键失败、等待、空状态。
4. PRD 与 dev spec 使用相同的需求/屏幕编号，放进同一个评审工作区。
5. 每次修改同步更新界面、规则、验收和变更记录；按章节给 AI 提供完整上下文。
6. 评审时走一遍真实任务，而不只看漂亮页面；可选录制短视频。

作者在自己的流程中不再依赖手绘/Figma，并不意味着其他团队应该放弃 Figma。我们保留 Figma 做可编辑视觉与团队协作，交互评审工作区负责流程和文档定位。

### 本次迭代增加的部分

- **证据分层**：用户已确认 / 参考中观察到 / 我们提出 / 尚待确认。
- **稳定映射**：需求 R、屏幕 S、运营 O、验收 A 共用编号关系，避免同一个功能在多份文档里意思不同。
- **真实与模拟分离**：把真实地块数据、模拟地图、假出种、概念扫描、生成式季节预览明确标注。
- **状态先于装饰**：名额被抢占、机器卡种、相机拒绝、扫描失败、档案生成中必须有去路。
- **双向同步**：规则改动要定位到屏幕，屏幕改动也要回写规则和验收。
- **可追踪验收**：记录实际做过的检查；原型能点击不等于硬件、地图和扫描已经实现。

这些补充已写入 `prototype-linked-prd` 技能，不冒充作者原版技能。

## English

Source: [Zhenbingtu, “What does a product manager’s PRD look like in the AI era?”](https://www.xiaohongshu.com/discovery/item/6af68f820000000025010456). The video is approximately 4 minutes 15 seconds long. This summary uses sampled video frames and OCR of burned-in captions, cross-checked against key frames; it is not a complete audio transcript. The following is paraphrased, with approximate timestamps. The creator’s original group-only template and skill were not obtained.

### What the video explains

| Time | The creator’s approach | Problem addressed |
|---|---|---|
| 00:12–00:45 | The creator combines Chief of Staff and product responsibilities at an AI startup, with clear team roles. | Using AI does not mean one product manager performs all production engineering. |
| 00:49–01:24 | Stage one: a traditional PRD with AI-assisted writing, separate hand-drawn flows and simple prototypes. | Scattered documents and screens require repeated clarification with engineering. |
| 01:25–02:22 | Stage two: adapt the existing live product’s frontend in an isolated repository to create an interactive high-fidelity prototype; keep separate PRD and dev-spec documents in GitHub. | The PRD explains user scenarios and business requirements; the dev spec explains implementation. Interaction reduces ambiguity. |
| 02:23–02:54 | Optionally record a roughly 3–5-minute prototype walkthrough for asynchronous review. | Remote work, time zones, and repeated verbal explanations. |
| 02:57–04:00 | Stage three: interactive prototype on the left; PRD, development notes, page design, and change log on the right. Include versioning, added/changed markers, links to interface locations, and “copy this chapter for AI.” | Keep documents, their interface counterparts, and implementation context visible together; merge contributions from multiple PMs similarly to code. |
| 04:03–04:15 | Use structured, visual, actionable communication for rapid iteration. | Reduce handoff costs rather than increase document volume. |

### How to write the PRD

Start with who needs to do what, in which situation, and what counts as completion. Tie each requirement chapter to a screen or region: entry conditions, visible content, user actions, system feedback, exceptions, and acceptance criteria. Keep business meaning in the PRD and implementation in the dev spec. Dual documents and side-by-side location links come from the video; stable IDs, state tables, and acceptance mapping are additions in this adaptation.

For our project, “scan before planting” is insufficient. Machine QR/NFC opens the current event and approved plots. Ground scanning records the selected plot’s spatial form after seed collection and navigation. A scan cannot independently determine ecological suitability, and a successful scan does not mean sowing is complete.

### How to design software quickly

1. Define the iteration’s core loop and exclusions; start with one successful journey.
2. Reuse the frontend and components when a product exists. For our new product, first establish lightweight visual rules and screen structure.
3. Make the core journey clickable, then add consequential failure, waiting, and empty states.
4. Use matching requirement and screen IDs in the PRD and dev spec, inside one review workspace.
5. Update the interface, rules, acceptance criteria, and change log together; provide AI with complete chapter-level context.
6. Review by completing a task, not just looking at attractive screens; optionally record a short walkthrough.

The creator’s move away from hand drawings/Figma in their own process is not a general instruction to abandon Figma. We retain Figma for editable visuals and team collaboration; the review workspace links interactions to documentation.

### Additions in this adaptation

- **Evidence categories:** user-confirmed, observed in references, proposed, and unresolved.
- **Stable mapping:** requirement R, screen S, operator O, and acceptance A identifiers stay connected across documents.
- **Real versus simulated:** label actual plot data, mock maps, simulated dispensing, conceptual scans, and generated seasonal previews.
- **States before decoration:** capacity conflicts, dispenser jams, camera denial, scan failure, and archive generation delays need clear recovery paths.
- **Two-way synchronization:** rule changes point to screens; screen changes update rules and acceptance criteria.
- **Traceable validation:** record only checks actually performed. A clickable prototype does not establish working hardware, navigation, or scanning.

These additions are included in the `prototype-linked-prd` skill; it is not presented as the creator’s original skill.
