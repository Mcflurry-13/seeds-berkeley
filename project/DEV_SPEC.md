## v0.45 · Mobile and woodland strawberry
## 中文
新增 mobile.html 手机入口。野草莓卡全年展示同一成年株群的季节示意，冬季叶丛，春季开花，夏季果实。背面不再显示虚构的扫描人。Wickson 土壤压低高光。无真实物候记录。
## English
mobile.html opens the participant experience. Woodland strawberry cards illustrate an established colony through winter foliage, spring flowers and summer fruit. The reverse shows simulated stages without invented contributors. Wickson soil highlights are compressed. These are illustrative seasons.

## v0.42 · O01
## 中文
邻近点形成均匀浅绿区域，指针移动时仅在区域内部呈现绿色渐变。轮廓由示例点密度决定，不用于面积统计。
## English
Nearby dots form pale green patches. A local green gradient appears inside them on interaction. Sample density determines the outlines, independently of the area calculation.

## v0.41 · O01
## 中文
参考 Bencho Heat Word 的 Dots 模式，按点距缩放作用范围。指针与强度独立缓动，局部点阵扩张融合后按密度映射绿色色阶。移出后还原。减少动态时直接切换。保留点按进入地块、浮卡与月度柱状图。
## English
Inspired by Bencho Heat Word (https://bencho.dev/blocks/heat-word). A spacing-aware brush eases position and intensity independently, blending local dot shapes through a green palette. Exit restores the dots. Reduced motion skips easing. Field selection, tooltips and monthly bars are unchanged.

## v0.39 · O01
## 中文
地图每人一个圆点，无光晕。点阵大小表示人数，面积仍按有记录的 5 米方格去重。月度趋势恢复可点击柱状图。
## English
One map dot per visitor, with no glow. Dot clusters show people. Coverage counts distinct 5 m cells. Monthly trends use interactive bars again.

## v0.38 · O01
## 中文
白底矢量校园图。热区随指针渐变，浮卡显示附近示例点位的信息。月度点阵每点一人。仅管理端更新地理位置，覆盖面积仍按 5 米网格去重。
## English
White campus vector map with soft hover response and a nearby scan tooltip. One dot per person in monthly trends. Updated anchors apply only to the operator map. Coverage still uses unique 5 m cells.

## v0.37 · O01
## 中文
地图总览以低亮度连续热区表示扫描密度，地点旁为人数。点入放大，滑动或用方向键查看网格。人数、最近日期与植物主题为示例，面积按有记录的 5 米方格去重。减少动态跳过缩放过渡。
## English
A soft heatmap shows density and field labels show people. Select a field and inspect cells by pointer, touch or arrow keys. Counts, latest scan dates and planting themes are illustrative. Unique occupied 5 m squares determine coverage. Reduced motion skips the zoom transition.

## v0.36 · Field coverage
## 中文
S03 缩小植物名。O01 / O02 标题右侧选择月份，支持方向键、Escape 和减少动态。O01 使用本地 Esri 伯克利航拍图，示例位置按 5 × 5 米网格去重，覆盖面积为有记录的格数乘 25 平方米。亮晕不计入面积。无真实定位或身份信息。
## English
S03 uses smaller type. O01 and O02 share a month picker with arrow keys, Escape and reduced motion. The local Esri Berkeley aerial supports a sample overlay. Coverage equals occupied cells times 25 square metres, excluding glow. No real locations or visitor identities are collected.

## v0.35 · Monthly planting and field visits
## 中文
每月推荐一个主题及地块。每个可选地块只显示领种，种子匹配所选地块。S02 选地 → S03 领种 → S04 导航 → S05 扫描 → S06 预览 → S07 播种 → S08 保存。回看记录从收藏进入。按地点延续最近一次播种主题，十二月三块地均开花。O01 等高线地图与列表共享月份、选中地块和扫描人数，O02 按月显示库存。plantingPlan 为可替换示例，使用三种点云形态。人数按地块月度统计，跨地块求和。未联网，无真实花期或多人扫描验证。

## English
The monthly theme suggests a field. Every available plot follows S02 → S03 → S04 → S05 → S06 → S07 → S08. Collect the selected plot’s seeds before directions. View past scans in Collection. Each site retains its latest planting. All three bloom in December. O01 map and list share month, field and counts. O02 shows monthly stock. The sample plantingPlan uses three plant forms. Totals sum monthly counts per field. Bloom and community activity are illustrative and offline.

## v0.33 · Field capture and growth

S05 主动开始后现场取一帧，本机估算相对深度，不上传，不开放相册。相机或估算失败标明示例。几何仅在当前会话保留；刷新后恢复示例地表。S06 裸土，S07 只播一次，S08 不自动转动。S09 两面预渲染，切卡统一像素密度，背面可拖动。个人档案从播种月起，示例从一月起。幼芽、花果、动物为意象化模拟。Chrome 模拟摄像头、播种终态、十二个月、背面拖动、保存与打开档案已验证。未测真机。

Camera capture begins only on Start scanning. A single live frame is processed locally for relative depth. No gallery or upload. Sample fallback is labeled. Geometry is session-only. S06 shows bare ground, S07 plays once, S08 holds still. Both card faces are pre-rendered and draggable. Growth starts in the sowing month for saved records and January for samples. Plants and wildlife are illustrative. Tested with Chrome simulated camera, sowing, month selection, reverse orbit and archive flow. Physical devices untested.

## v0.32 · Territory / Collection

S06、S08、S09、S10 和 S11 共用照片地表、散点和按地块着色的植物。草莓阔叶红果、蓍草羽叶米白花、猴面花橙花。每月改变花果、光色和空间中的访客。动物、天气和植物均为视觉示意，并无观测数据。时间轴不改原记录。导入照片只在本机处理，确认后仅在本次会话关联地表点云，刷新后恢复示例地表，保留原存档元数据。

Shared terrain, animated fringe and botanical geometry across S06 and S08–11. Monthly visitors, weather and growth are illustrative. Scrubbing leaves the record intact. Photo-derived geometry stays in memory for this session only. Reloading uses sample ground and retained record metadata.

## v0.31 · S06 / Scan rings and botanical marks

地表颜色与相对深度来自照片，植被分簇、土层厚度与散点为视觉示意。2.6 秒扫描时环线和地块共用相机，完成后留底环与轻微漂浮的散点。减少动态时静止。S02、S03、S08、S11 按地块复用三枚手绘植物标识。

Photo color and relative depth inform illustrative foliage, soil thickness and scattered points. Rings rise in the same camera space over 2.6 seconds. A faint base ring and drifting fragments remain. Reduced motion renders a still. S02, S03, S08 and S11 use species-specific hand-drawn marks.

## v0.30 · S06 / Ground patch

S06 只显示独立地块，取地表局部，估算起伏，边缘逐渐稀疏。2.6 秒自下而上生成，支持环绕、俯仰和缩放。Use photo 取照片下部，仅本页使用。Wickson 采用校园地图局部。溪岸与草坡为未核实位置的参考图，暂用于 Grinnell 和 Goodspeed。形状、土层和高度仅示意。导入失败保留当前预览。

S06 isolates a patch of ground. Points build from the soil up over 2.6 seconds. Orbit, tilt and zoom. Use photo samples the lower foreground for this preview only. Wickson uses a campus map crop. Creek and meadow samples stand in for Grinnell and Goodspeed. Locations unverified. Shape, soil and height are illustrative. Failed imports keep the previous preview.

## v0.29 · S06 / Relative depth

校方配图仅用于课堂原型。按像素采样 RGB 和 Depth Anything V2 Small 估算的相对逆深度。非激光扫描，不能推断实地物种、尺寸或许可。Use photo 只在本机处理，离页释放预览，不写入档案。
Campus map samples are for classroom review. RGB plus estimated relative inverse depth supports limited parallax. Local imports stay in memory for S06 only. Keep assets/photo-depth next to the HTML. ONNX assets are loaded on first photo import.

- Wickson · https://www.berkeley.edu/map/wickson-natural-area/
- Grinnell vicinity · https://www.berkeley.edu/map/eucalyptus-grove/
- Goodspeed vicinity · https://www.berkeley.edu/map/faculty-glade/
- Photos © UC Regents. Confirm permission before public distribution.
- Depth Anything V2 Small quantized ONNX · https://huggingface.co/onnx-community/depth-anything-v2-small · Apache 2.0
- ONNX Runtime Web 1.20.1 · assets/photo-depth/ORT-LICENSE.txt and ORT-NOTICES.txt

## v0.26 · S03 / S07

seed-tile-data.js 由 seed_tile_v04_cw1.glb 轻量化得到，10 万个三角面，内嵌纸浆贴图。WebGL 2 展示包装，离页取消动画并释放上下文。减少动态时静态展示，确认步骤保留。无 WebGL 2 时沿用旧机器和线稿。
The Y-up mesh uses a vertex count, interleaved float position/normal/UV and uint32 indices. A separate WebGL 2 canvas shares the same mesh on both screens. Dispose on exit. Reduced motion keeps manual confirmation. The previous canvas machine and line art remain fallbacks.

> 2026-12-11：S12、S15、O03、O04 已删除；运营端为 O01 地块总览与 O02 种子机库存（示例数据）。下文涉及这些页面、观察/postcard 接口与设置的内容为历史记录。
> 2026-12-11: S12, S15, O03 and O04 are removed; the operator workspace is O01 Fields overview and O02 Seed machine stock (sample data). Text below about those screens, observation/postcard endpoints and settings is historical.

## v0.10 · 批注修订 / Annotation refinements

S03 NFC event replaces station scan wording; browser button simulates NFC. S04 destination marker opens an accessible large-arrow layer (close/Escape/arrival), with a fixed illustrative bearing, no live positioning or distance claims. S06 immersive black preview preserves the 2.6s reveal. S08 uses a unified light card. S09 retains only the month and glass seasonal slider. Chinese descriptive plot labels replace visible IDs; stable IDs remain in storage. Labels are proposed, not official place names.

## v0.9.2 · Inside the collection

Camera at the origin, monthly clouds on a surrounding spherical shell; 68° horizontal field of view, near-plane and viewport culling. Initial view contains two months. Pointer/arrow keys control viewing direction, with pitch limits and preserved view on return. Clouds remain illustrative geometry.

## v0.9 · 球形收藏与横向档案 / Orbital collection and territory carousel

S11 使用球面分布与透视投影，拖动改变 yaw/pitch，按深度绘制点云与月份标签；方向键提供替代操作。S09 展示所有已收藏档案（空状态为三张标注预览），横滑或箭头换卡；统一翻面图标和浅色无裁切卡面。

S11 uses spherical positions, perspective projection and depth sorting; dragging changes yaw/pitch, with arrow-key alternatives. S09 browses all saved records (three labeled previews when empty), with swipe/buttons, matching flip icons and clean light card faces. Point geometry remains illustrative.

# v0.8 · Spatial field and collection revision

## 中文
- 地图：撤销所有地图 clip-path 遮罩。空白来自固定的相机旋转、缩放与平移；完整地形仍可环绕。推荐点位放大到 2.8，三种种子图标和右下小按钮替代旧排版。
- 导航：共享三维校园地形与投影参数，路线为同坐标空间的示意路径，左侧只有毛玻璃步骤浮层。不是 GPS 实时路线。
- 排版：Explore / Collection 独立文档流留白；正文使用完整句段换行和 text-wrap:pretty；标题 balance。移除 FIELD NOTES 和 BOTANICAL VOLUME 等无意义界面标签。
- R05：S05 只显示抽象黑白点阵等待／扫描，不创建植物地块模型，也不含场地图片。用户开始扫描后，完成反馈才允许进入 S06。
- S07 增加可重播落种动画。S08 保存悬停确认保持不变。
- R09：Collection 改为悬浮点云空间和月份标签；打开后可左右平移，按钮及键盘左右键也可浏览。真实保存月份显示记录；没有记录的月份明确标为 Preview，不伪造用户贡献。
- S12 用信封与打开的明信片建立独立视觉；未收到真实更新时显示空状态与明确标识的样例。没有伪造日期、实景照片或管理员留言。
- 删除 S13、S14 页面注册与导航，旧指向返回 Collection。S09 双面档案保留。

## English
- Map: removed all map clip-path masks. Negative space now comes from fixed camera rotation, zoom and translation; the full terrain remains orbitable. Selected plots zoom to 2.8, with three seed icons and a small lower-right action.
- Navigation: shares 3D campus terrain and projection parameters. An illustrative route follows the same coordinate space, with only a frosted step overlay on the left. It is not live GPS routing.
- Typography: Explore / Collection receive independent document-flow spacing; copy uses sentence-based breaks and text-wrap:pretty, with balanced headings. Removed FIELD NOTES and BOTANICAL VOLUME interface labels.
- R05: S05 displays only an abstract monochrome dot field for waiting/scanning. It creates no botanical terrain and contains no site images. Starting and completing the scan enables review in S06.
- S07 adds replayable seed-fall animation. S08’s hover-and-confirm save remains unchanged.
- R09: Collection becomes a floating point-cloud space with month labels. Inside a month, swipe horizontally or use buttons/arrow keys. Saved months show records; empty months explicitly show previews rather than fabricated contributions.
- S12 uses an envelope and an opened postcard as a distinct visual structure. Without actual updates it shows an honest empty state and a labeled sample, without fabricated dates, photos or groundskeeper messages.
- Removed S13 and S14 screen registrations and navigation, redirecting former next links to Collection. S09’s two-sided memory remains.

---

# v0.7 · Field journey and two-sided memory

## 中文
- S01/S02：倾斜地图留出左上黑色空间，圆形浮标配细支点；点击先看简短预览，再进入当前地块专属详情。下方种子信息与右下确认入口取代重复卡片。
- S03/S04：机器 1.3 秒由远及近；扫描后种子包推出，用户确认取种后才标记 collected 并进入独立黑色导航。左侧路径节点，右侧路线与立体地块，不再重复推荐页面。
- R07 / S09：正面与背面共用一个 3D 翻转容器；浅色档案正面、深色季节背面有独立层级。环绕地块与翻卡按钮分开，避免手势冲突。背面月份滑轴改变示意地块，保存记录保持不变。
- R09 / S11：月份文件夹 → 堆叠卡片 → 打开 S09 → 翻转 → 返回原月与原卡片。S10 保留兼容入口但直接打开背面。S08 确认保存流程保留。
- 隐藏卡面 inert + aria-hidden；翻转时焦点转到可见面按钮；减少动态时直接切面。切换页面和卡面释放点云动画与 ResizeObserver。
- 移除通用 Strawberry Creek / Study 标签。地点与植物主题按上下文显示。地块描述、植物配置、路线和地形仍为演示，未连接硬件、实测扫描或实时导航。

## English
- S01/S02: tilted map with black upper-left space and circular stem markers. A compact preview leads to plot-specific details. Seed information and a lower-right confirmation replace repeated cards.
- S03/S04: a 1.3-second machine approach precedes scanning and pod extrusion. Only user confirmation marks collection and opens dedicated dark navigation, with route steps on the left and a route plus dimensional plot on the right.
- R07 / S09: one 3D flip container holds a light archive front and a dark seasonal reverse with distinct hierarchies. Orbit gestures and the flip button are separate. The reverse’s month slider changes an illustrative field without changing saved records.
- R09 / S11: monthly folder → card stack → S09 → flip → return to the same month and card. S10 remains a compatibility entry to the reverse. S08 retains explicit save confirmation.
- Hidden faces use inert and aria-hidden; focus moves to the visible face after flipping. Reduced motion switches immediately. Page and face changes dispose point-cloud animation and ResizeObserver resources.
- Removed the generic Strawberry Creek / Study label. Place and botanical theme are contextual. Plot descriptions, plant assignments, routes and terrain remain demonstrations without hardware, measured scanning or live navigation integration.

---

# v0.6 · Monthly collection and seasonal field

## 中文
- S08：1.3 秒聚拢 + 0.95 秒成卡，随后无限期居中悬停；用户确认后用 1 秒飞入 Collection。取消和 Escape 不保存；减少动态模式仍保留确认步骤。
- S11：1–12 月毛玻璃 2.5D 收藏夹，各月植物主题不同。打开后显示堆叠卡片，前后切换，翻转进入 Changing Season。
- S10 / 卡片背面：连续月份滑轴改变同一立体点云的草地颜色、植被高度、花量及雨点/蝴蝶/松鼠氛围，保持环绕操作。夏季干草金色、常绿植被保留，冬季湿润深绿，无雪景。
- 月度植物是插画主题，不是核实过的物候日历。季节模型是气候启发的程序示意，不是实测扫描、未来预测或真实成长记录。
- 保存使用 seed-territories-v2 数组，兼容旧单条记录；按地块 + 年 + 月去重。存储失败时明确显示仅本次会话。预览卡不计入 saved 数量。

## English
- S08: 1.3-second gathering and 0.95-second card formation, followed by indefinite centered hovering. Confirmation triggers a 1-second flight into Collection. Cancel and Escape save nothing; reduced motion retains confirmation.
- S11: January–December frosted 2.5D folders with distinct botanical themes. Open a monthly card stack, browse cards, and flip into Changing Season.
- S10 / card reverse: a continuous month slider changes the same volumetric point field’s grass color, vegetation height, flower density, and rain/butterfly/squirrel atmosphere while preserving orbit controls. Summer has golden dry grasses and retained evergreens; winter is damp and green, without snow.
- Monthly plants are illustrative themes, not a verified phenology calendar. The seasonal model is a climate-inspired procedural study, not a measured scan, forecast or observed growth record.
- Persistence uses the seed-territories-v2 array, migrates the old single record and deduplicates by plot + year + month. Storage failure is explicitly session-only. Preview cards do not increase saved counts.

---

# v0.5 interaction contract

## 中文

新增 machine.js：以多边形三维几何重建 B v52b oak cabinet；非 photogrammetry。selectedPlot 在地图、机器、目的地与归档间传递。领种状态仅当前会话；仅演示，不发出硬件命令。扫描为 2.6 秒生成动画；rAF 在离页时清理。地图轮廓独立渲染，主场景转场暂不添加。

## English

machine.js reconstructs the B v52b oak cabinet as polygonal 3D geometry, not photogrammetry. selectedPlot passes through map, station, destination and archive. Collection state is session-only and sends no hardware commands. Scanning is a 2.6-second reveal; animation frames are cleaned up on exit. Contours render separately; general page transitions remain deferred.

---

# v0.4 实现契约 / Implementation contract

## 中文

campus.js 为所有地图共用 WebGL 渲染器；数据通过 build.py 内嵌，支持 file://。高程来源 USGS/Mapzen，20 m 等高距，纵向夸张以增强空间感。A–03 等仅为演示位置。archive.js 管理本机 seed-territory-v1 记录；取消页面时不继续保存，减少动态效果时跳过动画，存储失败回退会话。植物仍为程序生成，不是实测重建。

## English

campus.js is the shared WebGL map renderer; build.py embeds data for file:// use. Elevation uses USGS/Mapzen data, 20 m contours and exaggerated relief. Plot locations are illustrative. archive.js owns the local seed-territory-v1 record; leaving the scene cancels saving, reduced motion skips animation, and storage failure falls back to session state. Plants remain procedural, not a measured reconstruction.

---

# Seed / Development specification

> v0.2 视觉修订（取代本文旧版视觉建议）：浅色冷灰背景、毛玻璃面板、黑色点云视窗；英文展示标题使用选中节点实际字体 Cormorant Garamond Italic。已经加入可拖拽、缩放的图像点云浮雕演示，深度非实测；其余硬件和后端仍未接入。
> v0.2 visual revision (supersedes earlier visual guidance): light cool-gray surfaces, frosted glass, black point-cloud viewports, and Cormorant Garamond Italic matching the selected node. Drag/zoom is implemented for an image-derived relief with non-measured depth; hardware and backend remain unconnected.


v0.2 · 2026-12-10 · 提案 / Proposed architecture

## 中文

### 状态与数据模型

- `Event`: id、标题、模式 sowing/observation、开放窗口、发布状态 draft/open/paused/closed、批准人、方法版本、机器、地点。
- `Plot`: id、边界/基础模型、现场编号、可达路线、活动容量单位、批准物种/种子批次。具体容量单位需管理员决定，不用面积自动换算。
- `Reservation`: id、eventId、plotId、participantSession、expiresAt、状态 reserved/dispense_requested/collected/released/expired/needs_help。保留时限由试点配置，不假定永久占地。
- `DispenseAttempt`: requestId、reservationId、machineId、slotId、硬件确认与时间戳。硬件确认和用户说“拿到了”是不同证据。
- `ScanRecord`: id、plotId、贡献会话、source scan/photo/base_shape、原始资产、质量状态、处理状态。无相机权限也有 fallback。
- `Contribution`: id、participantId、reservationId、plotId、plantBatchId、methodVersion、sownAt、verification=self_report、syncStatus。一个领取对应一个确认记录；实际多份领取规则待运营批准。
- `TerritoryArchive`: id、contributionId、renderStatus、原始记录引用、美化模型版本、事实背面、seasonalPreviewIds。视觉渲染失败不删除 Contribution。
- `Observation`: id、plotId、capturedAt、publishedAt、authorId、照片、知识点、事实说明、版本。`PostcardDelivery` 关联 observation 与贡献者；站内可见与外部通知分开。
- `Consent`: 账户关联、通知渠道、分享位置/昵称、减少动效。仅存满足功能的必要资料。

### 服务契约（拟定接口，尚未实现）

| 操作 | 请求/关键约束 | 结果与屏幕 |
|---|---|---|
| GET /events/:id | 解析机器深链；检查活动状态 | S01 地图、植物、可用地块、关闭原因 |
| POST /reservations | eventId、plotId、idempotencyKey；事务检查批准、窗口、容量 | S02 成功或 409 capacity_conflict |
| POST /reservations/:id/dispense | 同一请求键只能发一次硬件命令；设备认证与回执 | S03 pending/confirmed/needs_help；未知结果先查询，不重复出种 |
| POST /scans | reservationId、source、资产引用 | S05–S06 queued/ready/failed；回退仍可继续 |
| POST /contributions | reservationId、methodVersion、selfReport、idempotencyKey；校验领取与地块 | S08 只有一次确认；客户端断网队列先标 pending |
| GET /archives/:id | 可读取自己的贡献；渲染异步 | S09 原始/美化/生成中/失败回退 |
| GET /plots/:id/observations | 只返回已发布更新与来源 | S12 实际事实，按拍摄日期显示 |
| POST /operator/observations | 有权限管理员；草稿→受众预览→发布 | O03 生成站内投递；通知另走 consent 过滤队列 |
| POST /operator/events/:id/state | 权限、版本校验与已领取者安排 | O02 暂停/关闭不破坏旧记录 |

推荐客户端路由：`/event/:eventId`、`/event/:eventId/plot/:plotId`、`/collect/:reservationId`、`/navigate/:reservationId`、`/scan/:reservationId`、`/sow/:reservationId`、`/archive/:archiveId`、`/collection`、`/postcard/:observationId`、`/recap/:year`、`/settings`；管理员路由隔离于 `/operator/*`。评审原型用 `#S01` 等稳定 ID，不冒充生产路由。

### 必须保持的不变量

1. 地块批准来自管理员，不来自 AI 扫描。扫描成功不能自动确认播种。
2. 总有效保留+已领取容量不得超过活动批准容量；服务端事务与唯一键保障，按钮禁用不足以保障。
3. 机器状态不明时先查回执/人工处理；不能通过刷新重新出种。
4. 已领取种子不能因预约超时直接释放成可再次领取容量；未领取的过期保留才可释放。退种由工作人员核对处理。
5. UI 成功分清本地待同步、服务端已保存、模型生成中；用户离开不丢已确认事实。
6. 同一地点可有多个参与档案；独立收藏不意味着现实土地独占。
7. 季节示意不写入实际观察表；美化模型保留来源和版本。
8. 管理员发布一次观察可批量关联贡献者；外部推送尊重同意，原型绝不实际发送。

### 素材与交互实现边界

3D 画面在设计里用静态渲染/点云示意验证构图，后续再选择 WebGL/原生渲染方案。旋转限于物体查看，导航定位另有真实地理坐标；不要用美化岛屿作为步行路线底图。减少动效时不自动旋转，提供平面图。翻卡用按钮和触摸皆可操作，背面包含地点、日期、植物与来源；不靠悬停才能看到信息。

相机、GPS、机器硬件、账号、推送、扫描重建、真实3D地图、植物预览模型均是后续依赖。当前交互工作区只实现页面跳转、规则定位、文档切换、章节复制、参考视觉切换、卡片事实翻面与异常展示；所有参与状态为本地演示。刷新可以重新开始，不保存真实身份/扫码数据。不得把本地按钮结果解释为校园实际操作。

### 验证计划

设计评审：A01–A13 逐条任务走查；让新用户说出“先扫哪里、去哪种、何时完成”。集成后：并发最后名额、重复点击/网络重试、机器确认丢失、领取后关闭活动、拒绝权限、离线提交重连、渲染失败、无更新月份、通知拒绝。原型检查只能验证导航和内容，不能证明这些服务约束已通过。

### 决策记录

共享地块+个人档案、推荐一块地、双导航、异步渲染是本轮设计提案。真实种植计划、硬件能力、扫描成本与隐私保留期限需团队和 groundskeeper 决定。本版本未部署生产、未连接校园系统、未发出任何 postcard。

## English

### State and data model

- `Event`: ID, title, sowing/observation mode, open window, draft/open/paused/closed status, approver, instruction version, machine and location.
- `Plot`: ID, boundary/base model, physical identifier, accessible route, event capacity unit and approved species/seed batch. Staff define capacity units; do not infer them automatically from area.
- `Reservation`: ID, event/plot IDs, participant session, expiry and reserved/dispense_requested/collected/released/expired/needs_help status. Configure expiry during the pilot; this is not permanent land ownership.
- `DispenseAttempt`: request ID, reservation/machine/compartment IDs, hardware confirmation and timestamps. Hardware confirmation and a participant’s “I have it” are different evidence.
- `ScanRecord`: ID, plot, contribution session, scan/photo/base_shape source, raw assets, quality and processing state. Camera denial still supports a fallback.
- `Contribution`: ID, participant/reservation/plot/batch IDs, instruction version, sowing time, verification=self_report and sync state. One collection maps to one confirmation; multiple-packet rules require operational approval.
- `TerritoryArchive`: ID, contribution ID, rendering state, source reference, enhanced model version, factual back and seasonal preview IDs. Rendering failure does not delete a contribution.
- `Observation`: ID, plot, capture/publication dates, author, photos, learning point, factual description and version. `PostcardDelivery` connects observations to contributors; in-app visibility and external notifications are separate.
- `Consent`: account linking, notification channels, name/location sharing and reduced motion. Store only information needed for the function.

### Service contracts: proposed, not implemented

| Operation | Request/key constraints | Result and screen |
|---|---|---|
| GET /events/:id | Resolve machine deep link; check event state | S01 map, plant, available plots and closure reason |
| POST /reservations | eventId, plotId, idempotencyKey; transactional approval/window/capacity check | S02 success or 409 capacity_conflict |
| POST /reservations/:id/dispense | A request key issues at most one hardware command; device authentication and receipt | S03 pending/confirmed/needs_help; query unknown outcomes before retrying |
| POST /scans | reservationId, source, asset reference | S05–S06 queued/ready/failed; fallback remains available |
| POST /contributions | reservationId, instruction version, self-report, idempotency key; validate collection and plot | S08 one confirmation; offline client queue initially shows pending |
| GET /archives/:id | Authorize access to the contribution; asynchronous rendering | S09 original/enhanced/generating/fallback |
| GET /plots/:id/observations | Published observations and provenance only | S12 factual updates ordered by capture date |
| POST /operator/observations | Authorized administrator; draft→audience preview→publish | O03 in-app deliveries; consent-filtered external queue separately |
| POST /operator/events/:id/state | Authorization, version checks and guidance for collected packets | O02 pause/closure preserves old records |

Suggested routes: `/event/:eventId`, `/event/:eventId/plot/:plotId`, `/collect/:reservationId`, `/navigate/:reservationId`, `/scan/:reservationId`, `/sow/:reservationId`, `/archive/:archiveId`, `/collection`, `/postcard/:observationId`, `/recap/:year`, `/settings`; isolate operator routes under `/operator/*`. The review prototype uses stable `#S01`-style IDs rather than claiming production routes.

### Required invariants

1. Staff approve plots; AI scans do not. A scan never automatically confirms sowing.
2. Active reservations plus collected capacity cannot exceed the approved limit. Enforce transactions and uniqueness server-side; disabling buttons is insufficient.
3. Query receipts or involve staff for unknown machine outcomes; refreshing must not dispense again.
4. Collected packets cannot be released for recollection merely because a reservation expires. Only uncollected expired reservations release capacity. Staff verify returns.
5. Distinguish locally pending, server-saved and rendering states. Leaving the screen does not lose confirmed facts.
6. Multiple personal archives may refer to the same physical place; collection does not create exclusive land ownership.
7. Keep seasonal illustrations outside actual observations; retain enhancement provenance and versions.
8. Batch-link one staff observation to contributors; honor notification consent. The prototype never actually sends messages.

### Asset and interaction boundaries

Use static renders/point-cloud illustrations to test composition before selecting WebGL or native rendering. Object rotation is separate from geographically accurate navigation; an enhanced island is not a route map. Reduced-motion mode avoids automatic rotation and provides a 2D alternative. Card flipping works through explicit buttons and touch, with location, date, plant and provenance on the back; information never depends on hover.

Camera, GPS, dispenser hardware, accounts, notifications, scan reconstruction, actual 3D maps and plant-preview models remain future dependencies. The current review workspace implements screen navigation, requirement location, document switching, chapter copying, reference-style switching, card facts and exception display. All participation states are local demonstrations. Refreshing can restart the flow; no real identity or scan data is saved. Local button responses are not campus operations.

### Validation plan

Design review: walk through A01–A13 and ask new users to explain what they scan first, where they plant and when they finish. After integration: test final-slot concurrency, repeated clicks/network retries, lost hardware receipts, closure after collection, denied permissions, offline reconnection, render failure, months without updates and denied notifications. Prototype checks validate navigation/content, not these service guarantees.

### Decision record

Shared plots with personal archives, one recommended plot, two primary destinations and asynchronous rendering are this iteration’s proposals. Actual planting plans, hardware capabilities, scan cost and data-retention periods require team and groundskeeper decisions. This version is not deployed to production, connected to campus systems or sending postcards.
