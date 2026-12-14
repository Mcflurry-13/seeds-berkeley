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

## v0.29 · S03 / S06 / S07

S03、S07 包装保持正面。S06 支持伯克利实景示例和本地照片的单图深度预览，不保存导入图片。S07 展示沿压痕撕开并撒种，用户完成后确认。
The packet stays front-facing. S06 estimates depth from campus images or a local photo for preview only. S07 shows opening along the seams and scattering the seeds, then waits for confirmation.

## v0.26 · S03 / S07

S03 模拟碰手机后，蜂窝抽屉打开，六边形包装向前弹出并悬浮旋转。用户确认取走后再导航。S07 复用同一包装，用户自行确认播种完成。
After the simulated phone tap, the drawer opens and the hexagonal packet springs forward and turns in place. Confirm collection to navigate. S07 reuses the packet until the participant confirms sowing.

## 从导航到收藏的信息层级（现行，2026-12-12）/ Navigation to Collection: current structure

本节是导航、扫描、播种指引与“Save to Collection 之后”的唯一现行说明。下方 v0.5–v0.10 各节是历史记录，凡与本节冲突（球形收藏空间、月份文件夹、堆叠卡片、Preview 示例卡、S04 页面底部的到达按钮、S05 的 Review 按钮、S07 的点云播种动画与三步说明、S13/S14），以本节为准。

**中文**

**到达地块（S04）** 分三步，一次只让用户做一件事：
1. 进入时地图上没有路线，只有目的地标记。标记放大、带脉冲光圈和 “Tap for the route” 提示，是页面上唯一的主操作。
2. 点标记后，左侧步骤浮窗从上到下展开（种子站 → 校园小路 → 目的地），同时地图上的虚线路线开始绘制。
3. 展开完成后，浮窗下方出现 “Go to this spot”。点它进入方向指引层，“I’m here · Start scanning” 只在这一层出现。页面底部原来的黑色按钮已删除。

**扫描（S05 → S06）**：点 Start scanning 后，点阵上出现一圈扫过的高亮和一条走完一圈的进度环（约 2.8 秒），走完后自动进入扫描预览，不需要再点一次。扫描仍是模拟。

**播种等待页（S07）**：播种不需要教程，把种子放进土里即可，所以这一页是等待页，不是步骤说明。正中是悬浮旋转的六边形纸浆包装，下方循环显示种子落向土面，下面一句 “Put your seeds in the ground.”、一句 “Take your time. This page waits for you.” 和三个缓慢明灭的小点。页面底部保留 “Follow the packet’s instructions, then confirm when finished.” 和 “I have finished sowing”。点完成后进入 S08，回看之前的扫描点云，再保存到收藏。原来的三步说明（松土 / 撒种 / 覆土）已删除。

**保存之后只有两层。**

1. **收藏（S11）：月份转盘。** 有两个状态，照参考视频的结构做，底色改成深色。
   - **浏览状态**（深灰底）：每个月是一个黑色大圆，横向排成一排，当前月份的圆居中，左右两个月被屏幕边缘切掉一部分。圆里面悬浮着这个月的地块点云（最多三团，大小不一）。底部是灰色转盘，边缘排着 12 个月份圆点，正上方的一个是当前月份，稍大、带描边；这个状态下圆点和转盘**不相连**。拖转盘、点月份圆点、左右滑动或按左右方向键换月。
   - **打开状态**：点居中的黑色圆（或再点一次当前月份圆点、按 Enter）。黑色圆放大铺满全屏，点云随之变大散开；其他月份圆点淡出，当前月份圆点通过一段细颈和转盘连在一起。
   - 打开后点一团点云：它移到正中放大，其他地块淡出，下方出现植物名、地块名、播种日期与时间。再点一次或点 “Open card” 进入卡片（S09）。
   - 点空白处或按 Escape 逐级退回；打开状态下拖动或换月会先收起。
   - 每个月都有点云：没有真实记录的月份由一条示例记录补上（见下）。点云没有色晕，背景不染色。
   - 进入时默认停在最近一条记录所在的月份（浏览状态）；从保存流程或从卡片返回时，直接是该月份的打开状态。
2. **地块卡片（S09）。** 纯黑底，卡片保持浅色。从收藏页的某个月份进入时，只包含这个月的记录（只有一条时没有翻页）；顶部只有一个返回键，回到收藏页的这个月份。卡片排在一个环上，当前卡在前，另外两张明显缩小（约六成）、变暗，退在后面。箭头、点两侧卡片、横向拖动都可以转到下一张。卡片可翻面。
   - 正面是“我的”：地块名、植物名、点云、保存日期与时间。**不再有 Preview 卡**：每张卡都带日期。
   - 背面是“大家的”：同一地块的社区扫描，拖动滑轴看不同人的扫描与日期。

**样机**：原型的手机框改为真实 iPhone 的逻辑尺寸 393 × 852pt（iPhone 15 / 16），无边框，圆角 55，带系统状态栏图标和底部横条；内容超过一屏时在框内滚动，底部导航固定。

**关于示例记录**：为了让评审时三块地都有卡片，用户还没有保存过的地块由三条写在代码里的示例记录补上（2026 年 11 月 3 日、8 日、21 日）；另外，收藏页里没有任何记录的月份各补一条示例记录（共 12 条备用，三种植物轮换），从收藏页点开它时，卡片轮播里只有它这一张。它们只用于演示，不写入本机存储；界面上不再标注 Preview（用户 2026-12-12 决定），所以它们看起来和真实记录一样。正式产品里只显示真实保存的记录。

返回原路退回：卡片 → 收藏，回到卡片所在的月份。S10 不是独立页面，只是直接打开卡片背面的别名。

已删除、不再属于产品的页面：成长明信片（S12）、设置与可访问性（S15）、年度回顾与分享（S13/S14）。

**运营端（管理员）** 只有两页，顶部切换：
- **地块总览（O01）**：伯克利所有可种的地块，每块地本月有多少人播种、多少人扫描，以及领了种子还没播的人数。
- **种子机库存（O02）**：本月机器里是哪几种种子，各装了多少包、被领了多少、还剩多少，余量不足时标 Low。

运营端数字目前全部是标注 Sample data 的示例，没有接入真实机器或计数。

待定事项：(1) 一个月超过三块地时如何陈列（现在只显示前三块）；(2) 示例记录不标注是否可接受到正式评审之外；(3) 收藏页字体仍用系统字体，没有换成风格画布里的 Outfit（项目规定全局用系统字体）。

**English**

**Reaching the plot (S04)** takes three steps, one action at a time:
1. On entry the map shows no route, only the destination marker. The marker is enlarged, pulses and carries a “Tap for the route” hint; it is the only primary action.
2. Tapping it unfolds the step panel on the left from top to bottom (seed station → campus path → destination) while the dashed route draws on the map.
3. When the panel has unfolded, “Go to this spot” appears beneath it and opens the direction layer. “I’m here · Start scanning” lives only there; the black button at the bottom of the page is removed.

**Scanning (S05 → S06):** after Start scanning, a highlight sweeps once round the dot field with a progress ring (about 2.8s), then the scan preview opens by itself with no second tap. The scan is still simulated.

**Sowing wait (S07):** sowing needs no tutorial, the seeds simply go into the soil, so this is a waiting page rather than instructions. A rotating hexagonal pulp packet with seeds falling onto the soil sits in the centre above “Put your seeds in the ground.”, “Take your time. This page waits for you.” and three slowly pulsing dots. The line “Follow the packet’s instructions, then confirm when finished.” and “I have finished sowing” stay at the bottom. Finishing leads to S08, where the earlier scan is reviewed and then saved to Collection. The former three steps (loosen / scatter / cover) are removed.

**After saving there are two levels.**

1. **Collection (S11): a month dial.** Two states, structured after the reference video, on a dark ground.
   - **Browse** (dark grey ground): each month is a large black disc in a horizontal row, the current month centred and its neighbours cut by the screen edges. The month's field clouds float inside it (up to three, at different sizes). A grey wheel at the bottom carries twelve month knobs; the one at the top is the current month, slightly larger with a ring. In this state the knob is **not** joined to the wheel. Drag the wheel, tap a knob, swipe, or use the left/right keys to change month.
   - **Open**: tap the centred disc (or the current knob again, or Enter). The black disc grows to fill the screen and the clouds grow and spread; the other knobs fade out and the current knob joins the wheel by a thin neck.
   - In the open state, tapping a cloud centres and enlarges it, fades the others and shows plant, plot, and sowing date and time. Tapping again or “Open card” opens the card (S09).
   - Empty space or Escape steps back one level; dragging or changing month while open closes it first.
   - Every month has a cloud: months without a real record are filled by one sample record (see below). Clouds have no glow and the ground is not tinted.
   - It opens in browse on the month of the latest record; arriving from a save or returning from a card it is already open on that month.
2. **Plot card (S09).** Pure black ground with light cards. Opened from a month in Collection it holds only that month's records (no paging when there is one); a single back control at the top returns to that month. Cards sit on a ring: the current one in front, the other two clearly smaller (about 60%) and dimmed behind. Arrows, tapping a side card or a horizontal drag turn it. The card flips.
   - Front is mine: plot, plant, point cloud, saved date and time. **There are no Preview cards**: every card carries a date.
   - Back is everyone's: community scans of the same plot along a rail.

**Device frame:** the prototype's phone is the real iPhone logical size 393 × 852pt (iPhone 15 / 16), bezel-less with a 55 corner radius, system status icons and the home bar; longer content scrolls inside it with the bottom navigation fixed.

**About sample records:** so that all three plots have a card in review, plots the participant has not saved are filled by three hard-coded sample records (3, 8 and 21 November 2026); in addition, each month with no record at all gets one sample record in Collection (twelve on standby, rotating the three plants), which is the only card in the carousel when opened from Collection. They are for demonstration only and never written to storage; they are no longer labelled Preview (user decision 2026-12-12), so they look like real records. A shipped product shows saved records only.

Back retraces the path: card → Collection, on the card's month. S10 is only an alias that opens the card's back.

Removed and no longer part of the product: growth postcards (S12), settings and accessibility (S15), yearly recap and sharing (S13/S14).

**Operator workspace (administrators)** has two pages with a switch at the top:
- **Fields overview (O01)**: every plantable field at Berkeley, with how many people sowed and scanned it this month, plus how many collected seeds but have not sown.
- **Seed machine stock (O02)**: which seeds are in the machine this month, packets loaded, collected and left, tagged Low when stock runs short.

All operator figures are sample data tagged as such; no real machine or counter is connected.

Open items: (1) how to show more than three fields in one month (only the first three appear now); (2) whether unlabelled sample records are acceptable beyond design review; (3) Collection keeps the system font rather than the Outfit face in the taste canvas (project rule: system font everywhere).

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

# v0.5 interaction acceptance

## 中文

R01/R02：默认近景地图；每个点位可选，打开玻璃详情、聚焦并确认。R03：确认地块后扫描机器、展示出种，用户确认拿到种子后进入目的地引导。R04：目的地引导不再推荐或重新选择地块。R05：扫描未完成不得打开结果；支持减少动态效果。全流程为交互演示，真实定位/机器/扫描尚未接入。

## English

R01/R02: closer default atlas, selectable markers, glass popup, focused location and confirmation. R03: after plot confirmation, scan the station, show dispensing, then let the user confirm collection before destination guidance. R04: guidance no longer repeats recommendations or selection. R05: results remain unavailable until capture completes, with reduced-motion support. Location, hardware and scanning remain simulated.

---

# v0.4 验收补充 / Acceptance additions

## 中文

R01：三个地图页共享底图、高程与视角；等高线可关闭，大图可展开。R07：点击保存后有可见归档过程，结束后出现收藏记录；重复保存不增加重复记录。空收藏有探索入口。存储失败不得声称已持久保存；减少动态效果仍能完成收藏。此原型不证明真实扫描、种植验证、导航或服务器同步。

## English

R01: all three map screens share imagery, elevation and view state; contours toggle and the atlas expands. R07: saving visibly archives the territory and produces a collection record; saving again creates no duplicate. Empty collections offer exploration. Storage failures must not claim durable saving; reduced motion still completes saving. This prototype does not validate scanning, planting, navigation or server synchronization.

---

# Seed / 产品需求文档

> v0.2 视觉修订（取代本文旧版视觉建议）：浅色冷灰背景、毛玻璃面板、黑色点云视窗；英文展示标题使用选中节点实际字体 Cormorant Garamond Italic。已经加入可拖拽、缩放的图像点云浮雕演示，深度非实测；其余硬件和后端仍未接入。
> v0.2 visual revision (supersedes earlier visual guidance): light cool-gray surfaces, frosted glass, black point-cloud viewports, and Cormorant Garamond Italic matching the selected node. Drag/zoom is implemented for an image-derived relief with non-measured depth; hardware and backend remain unconnected.


v0.2 · 2026-12-10 · 供团队评审，产品名 Seed 为暂定名。

## 中文

### 1. 产品定位与本轮边界

把 groundskeeper 原有、需要招募与说明的种植活动，变成路过校园即可参与的短体验。用户通过机器发现活动，领取一份对应种子，到批准地块播种，再获得属于自己的参与档案。后续通过收藏和同一地块的社区扫描建立人与地点的关系。

**核心价值不是占领更多土地，而是“我在校园的这块地方留下过一个开始”。** Territory 是数字参与归属和收藏，不是私有土地，也不要求靠维护续期。活动可以按月有一天快闪，但只有真实需要和季节适合时才播种。年度循环包含观察、回访和成果，不强制每月种新植物。

已确认：机器扫码/NFC 先于地块导航；到地后先扫描再播种；首页以 3D 场地为主；翻转 territory 卡片；groundskeeper 的成长 postcard；弱化维护。

本轮提案：主要导航只保留「探索 Explore」「收藏 Collection」，新动态融入收藏；设置是次级入口；一个推荐地块优先，换一块为次级；观察型月份仍可举办快闪。MVP 不做抢地、维护衰减、公开排名、社交论坛、复杂种子市场或 AI 生态诊断。

### 2. 角色与责任

| 角色 | 想完成的事 | 负责什么 |
|---|---|---|
| 路过的学生/访客 | 快速知道活动并完成一次参与 | 核对种子与地块、按指引播种、自述完成 |
| 回访参与者 | 知道自己的地后来怎样 | 查看 postcard、了解植物、可选回访和再参与 |
| Groundskeeper/活动管理员 | 用有限精力组织实际需要的活动 | 审核植物、地块、容量与方法；维护；批量发布真实更新 |
| 现场工作人员 | 处理机器与定位例外 | 卡种、错包、路线求助、异常归还等人工支持 |

### 3. 信息架构

```text
机器 QR / NFC ─→ 当前活动 → 探索（3D 地图）
                           ├ 推荐地块 → 领种 → 导航 → 扫描 → 扫描预览 → 播种
                           │                                      → 保存参与 → Territory 档案
                           └ 活动已结束/无名额 → 成果与后续活动
收藏（月份转盘，12 个月份）
     └ 点月份：该月地块在原地散开（不换页）
          └ 点地块 → Territory 卡片
               ├ 正面：我的记录（地块、植物、点云、保存日期）
               └ 背面：社区扫描（同一地块，其他人的扫描与日期）
运营端 ─→ 地块总览（播种/扫描人数）⇄ 种子机库存（本月种子与余量）
```

首次入口从机器建立上下文；用户之后直接打开 App，可以看探索地图或自己的收藏，不必反复回机器扫码。具体浏览默认页可以记住上次位置，但新用户落在探索。

### 4. 主线 User Journey

| 阶段 | 用户问题 | 界面/动作 | 获得的反馈 | 设计目的 |
|---|---|---|---|---|
| 发现 | 这是什么？我可以参加吗？ | 机器醒目的 NFC/QR；S01 直接展示活动场地 | 本轮植物、可参与地块、简单步骤 | 不用先做问卷或漫长注册 |
| 领取 | 去哪种？拿哪包？ | S02 推荐并确认地块；S03 对应蜂巢格出种 | 一份对应种子、明确目的地 | 降低选择负担，避免盲领 |
| 前往 | 怎么走？到了哪里？ | S04 路线与校园地标，现场编号核对 | 到达正确地块 | 真实空间与数字地图接上 |
| 记录 | 这块地会怎么成为我的？ | S05–S06 扫描形状，可替代记录 | 自己捕捉的点云片段 | 形成个人参与的仪式 |
| 播种 | 怎么种才对？ | S07 图示步骤，按管理员指引完成 | S08 参与记录保存，渲染可稍后完成 | 播种动作才是核心完成事件 |
| 收藏 | 我留下了什么？别人在这里留下了什么？ | S11 月份转盘，地块点云点击放大；S09 双面卡片（S10 仅为直达背面的别名） | 正面：地点、植物、日期与自己的记录；背面：同一地块的社区扫描 | 有具体可保存的成果，并看见自己是其中一员 |
| 回访 | 后来怎么样？ | 回到收藏，翻到卡片背面看同一地块的社区扫描（成长明信片 S12 已删除） | 同一地块上其他人的扫描与日期 | 由他人的参与带动回访，不以惩罚催维护 |
| 再参与 | 下一次能做什么？ | 回到探索，参加下一场已公布的活动（S13 回顾、S14 分享已删除） | 与地点的持续联系 | 动机来自贡献和故事，不来自刷榜 |

### 5. 页面与内容层级

参与者端 **15 个屏幕/状态组**，运营端 **4 个屏幕**，完整进入条件、主动作、异常和层级见 [screen-specs.md](screen-specs.md)。这不意味着做 19 个一级菜单：S02、S06、S08 等可以是地图上的底部面板或流程状态。

每屏最多一个主要推进动作；首先让用户看到对象（地块/种子/模型/照片），其次状态和去向，再提供必要解释。地图页不铺满介绍文字；扫描页不同时要求选种；成功页先确认已保存参与，后台模型生成不阻塞离开。

### 6. 需求与验收

| 编号 | 规则 | 关联屏幕 | 验收条件 |
|---|---|---|---|
| R01 | 机器链接携带活动上下文；首页可视化 | S01 | A01：有效链接打开对应活动；过期/关闭链接有明确状态，不显示可领取。 |
| R02 | 只允许参与已批准且有容量的地块 | S02 | A02：两个用户抢最后名额时仅一个保留成功；失败方可换地块。 |
| R03 | 领取与地块/种子绑定 | S03 | A03：同一领取请求重试不重复出种；卡种进入人工处理。 |
| R04 | 导航先于土地扫描 | S04 | A04：没有定位权限仍可通过地标与地块编号到达。 |
| R05 | 扫描记录形状，不判定适种性或播种完成 | S05–S06 | A05：扫描失败可用基础形状继续；扫描成功不产生完成贡献。 |
| R06 | 播种按本活动批准指引执行 | S07 | A06：未配置方法的活动不可发布；确认按钮明确为用户自述。 |
| R07 | 完成记录与视觉生成解耦 | S08–S09 | A07：渲染失败不丢参与；重复提交只产生一条贡献与一份对应档案。 |
| R08 | 社区扫描与示例数据分开 | S09 背面（S10） | A08：没有真实多人数据时，贡献者必须标注 Sample；用户本人的记录显示 You 与真实保存日期；实际 postcard 有拍摄日期和来源。 |
| R09 | 收藏不伪造记录 | S11 | A09：没有记录的月份显示空态；原型中的三条示例记录不写入存储（见现行说明）。 |
| R10 | （已移出本版）回顾与分享 | 无（S13–S14 已删除） | 不验收；如恢复需重新立项。 |
| R11 | （已移出本版）设置与可访问性页面 | 无（S15 已删除） | 不验收；系统的减少动态偏好仍在各页生效。 |
| R12 | 管理员能看到每块地的参与情况 | O01 | A12：每块可种地块显示本月播种人数与扫描人数；按人计数；不把领种或播种数当成活量。 |
| R13 | 管理员能看到种子机当月库存 | O02 | A13：显示本月每种种子的装入、已领、剩余包数；余量不超过四分之一时提示。未接入真实机器前必须标注示例数据。 |

### 7. 整年活动循环（运营模板，不是已验证的伯克利园艺日历）

| 月份 | 可安排的活动内容 | App 留下什么 |
|---|---|---|
| 1 月 | 回看上季地块与实际需求，公布年度主题 | 旧档案、实际观察 postcard |
| 2 月 | 地点故事/种子认识快闪；仅有批准任务才领种 | 活动预告、植物知识 |
| 3 月 | 如有合适春季任务，开展一次限量播种日 | 新 territory；无任务则观察活动 |
| 4 月 | 成长观察、同一地点回访 | 实拍进展，与旧扫描对照 |
| 5 月 | 花期/植物关系主题，是否补播由管理员判断 | 知识 postcard，不强制新收藏 |
| 6 月 | 学期成果与离校前回顾 | 季度小结、贡献地图 |
| 7 月 | 暑期低频更新，必要维护由管理者安排 | 季节近况，不推参与打卡 |
| 8 月 | 整理库存、地块与秋季活动准备 | 下一轮预告，旧档案持续保留 |
| 9 月 | 开学快闪、地点导览；满足条件再领种 | 新用户低门槛入口 |
| 10 月 | 若园艺计划支持，安排秋季播种窗口 | 新参与记录和扫描 |
| 11 月 | 雨后/季节变化观察，或批准的补播活动 | 真实更新与前后对照 |
| 12 月 | 年度地图、共同成果、下一年需求复盘 | 年度回顾、可分享卡片 |

每月固定的是一次可沟通的活动窗口，不是固定的植物更换频率。所有播种月份均受 groundskeeper 审核、实际地块、天气、物种和库存约束；本次没有重新验证具体校园月度计划。

### 8. 两套视觉如何用在同一个产品

**Botanical Lab 负责操作层**：清晰灰绿底、实体标本式地块、少量悬浮标签、圆角底部面板；亮色只用于主动作和选中地块。降低参考图里白字浅灰的低对比问题。**Planto 负责情感层**：档案、成长回顾和活动品牌中使用暗部、局部自然光、细碎草地与少量暖色点缀。两套不是在每页随意混色，字号、按钮、间距保持一个系统。

建议基础：390px 移动端；16px 正文、14px 辅助信息、32–36px 页面标题；24px 水平边距、8px 间距基数、24–28px 面板圆角；触控区域至少 44px。高保真最终字体待选，Figma 分析板暂以 Inter / Cormorant Garamond 替代原图无法确认的字体。主流程适合浅色高可读界面，档案可切为暗色聚焦对象。

素材清单：一份经确认的校园场地图与无障碍路线、每地块基础形状与编号、植物辨识照片/批准名称、机器蜂巢模型与出种状态、播种步骤图、实景扫描与回退平面图、独立背景的美化 territory、同一视角的季节示意组、带日期的实际成长照片、postcard 正反模板、少量一致图标。优先完成一个活动、一块地、一种植物、一张 postcard 的闭环，再拓展植物库。

### 9. 成效与未知项

衡量：有效机器会话→成功领取率；成功领取→服务端确认播种率；回访查看率（有新 postcard 的贡献者中实际打开的比例）；一次活动的管理员招募/现场讲解/发布更新所花时间；失败原因。人数、分母、观察周期都要记录。生态结果由管理员观察，不能从点击推导。先做一场小规模试点建立基线，再定数值目标。

待确认：实际地块及植物、库存/出种硬件接口、是否共享地块、多参与者容量单位、校园允许的路线与无障碍信息、扫描 SDK 与支持设备、账户恢复方式、管理员可承担的更新频率。默认采用共享地块+独立参与档案；这些提案不能伪装成已经批准的校园安排。

## English

### 1. Positioning and iteration scope

Turn existing groundskeeper-led planting activities, which require recruitment and explanation, into a short experience people can join while walking through campus. Participants discover an event at a machine, collect a matching seed packet, sow in an approved plot, and receive a personal participation archive. Their Collection and the community scans of the same plot sustain the relationship with the place.

**The core value is “I helped something begin here,” rather than acquiring more land.** Territory means digital attribution and collection, not private property, and does not expire for missed maintenance. A one-day monthly pop-up is possible, but sowing happens only when real needs and seasonal conditions support it. The yearly loop includes observation, revisits, and outcomes rather than compulsory new plants every month.

Confirmed: machine QR/NFC precedes navigation; ground scanning precedes sowing at the plot; a 3D-led home screen; flippable territory cards; groundskeeper growth postcards; reduced maintenance emphasis.

Proposed: only two primary destinations, Explore and Collection; updates inside Collection; secondary Settings; one recommended plot, with switching as a secondary action; observation-only pop-ups in non-planting months. The MVP excludes territorial conquest, maintenance decay, public rankings, forums, complex seed marketplaces, and AI ecological diagnosis.

### 2. Roles and responsibilities

| Role | Intended outcome | Responsibility |
|---|---|---|
| Passing student/visitor | Understand the event and complete one contribution quickly | Check packet and plot, follow instructions, self-report completion |
| Returning participant | Learn what happened to their place | View postcards, learn, optionally revisit and participate again |
| Groundskeeper/event administrator | Organize genuinely needed work with limited effort | Approve plants, plots, capacity and methods; maintain sites; batch-publish factual updates |
| Onsite staff | Resolve machine and location issues | Jams, wrong packets, route help, exceptional returns |

### 3. Information architecture

```text
Machine QR / NFC → Current event → Explore (3D map)
                                  ├ Recommended plot → Collection → Navigation → Scan → Scan preview → Sow
                                  │                                                       → Save contribution → Territory
                                  └ Closed/full event → Outcomes and future events
Collection (month dial, 12 months)
     └ Tap a month: its fields fan out in place (no page change)
          └ Tap a field → Territory card
               ├ Front: my record (plot, plant, point cloud, saved date)
               └ Back: community scans (same plot, other people's scans and dates)
Operator → Fields overview (people sowed / scanned) ⇄ Seed machine stock (this month's seeds and packets left)
```

The initial machine visit establishes context. Returning users can open Explore or Collection directly without rescanning the machine. The app may remember the previous destination; new users start in Explore.

### 4. Main user journey

| Stage | User question | Interface/action | Feedback | Purpose |
|---|---|---|---|---|
| Discover | What is this? Can I join? | Visible machine NFC/QR; S01 shows the event site | Current plant, available plots, simple steps | Avoid surveys and lengthy signup |
| Collect | Where do I go? Which packet? | S02 confirms a recommendation; S03 dispenses from the matching compartment | One packet and a clear destination | Reduce choice and unguided collection |
| Navigate | How do I get there? | S04 route, campus landmarks and physical plot ID | Correct arrival | Connect physical and digital space |
| Record | How does this become my territory? | S05–S06 capture the shape or a fallback record | Personal point-cloud fragment | Create a participation ritual |
| Sow | How do I plant correctly? | S07 illustrated, administrator-approved steps | S08 saves participation; rendering may finish later | Make sowing the completion event |
| Collect the memory | What did I leave behind? What did others leave here? | S11 month dial with fields that enlarge on tap; S09 two-sided card (S10 is only an alias that opens the back) | Front: place, plant, date and personal record; back: community scans of the same plot | Provide a tangible outcome and show the participant as one of many |
| Return | What happened afterward? | Back to Collection and the card's reverse for community scans of the same plot (growth postcards, S12, are removed) | Other people's scans of the same plot, with dates | Encourage return through others' participation rather than penalties |
| Join again | What can I do next? | Back to Explore for the next announced event (S13 recap and S14 sharing are removed) | Continued connection to a place | Motivate through contribution and stories, not rankings |

### 5. Screens and content hierarchy

There are **15 participant screen/state groups and 4 operator screens**. See [screen-specs.md](screen-specs.md) for entry conditions, actions, exceptions, and hierarchy. These are not 19 top-level menu items: S02, S06 and S08 may be map sheets or workflow states.

Each screen has one main progression action. Show the object first—plot, packet, model, or photo—then state and destination, then necessary explanation. Avoid text-heavy maps or seed selection during scanning. Confirm a saved contribution before discussing background rendering; users can leave while rendering continues.

### 6. Requirements and acceptance

| ID | Rule | Screens | Acceptance |
|---|---|---|---|
| R01 | Machine links carry event context; home is visual | S01 | A01: valid links open the corresponding event; expired/closed links clearly disable collection. |
| R02 | Only approved plots with capacity are available | S02 | A02: only one of two requests for the final slot succeeds; the other can choose another plot. |
| R03 | Collection binds packet and plot | S03 | A03: retries cannot dispense twice; jams route to staff. |
| R04 | Navigation precedes ground scanning | S04 | A04: landmarks and plot IDs support arrival without location permission. |
| R05 | Scanning records form, not suitability or completed sowing | S05–S06 | A05: failed scans can fall back; successful scans create no completed contribution. |
| R06 | Sowing follows approved event instructions | S07 | A06: missing instructions block publication; confirmation explicitly represents self-report. |
| R07 | Contribution persistence is independent of rendering | S08–S09 | A07: failed rendering loses no contribution; repeated submissions produce one contribution and corresponding archive. |
| R08 | Community scans remain distinct from sample data | S09 back (S10) | A08: without real multi-user data, contributors must be tagged Sample; the participant's own record shows You and the actual saved date; factual postcards have capture dates and provenance. |
| R09 | Collection never fabricates records | S11 | A09: months without records show only sample fields labelled Preview, never counted as saved. |
| R10 | (Out of this version) Recap and sharing | None (S13–S14 removed) | Not accepted; reinstating needs a new decision. |
| R11 | (Out of this version) Settings and accessibility screen | None (S15 removed) | Not accepted; the system reduced-motion preference still applies on each screen. |
| R12 | Administrators can see participation per field | O01 | A12: every plantable field shows people who sowed and people who scanned this month; counted per person; collected or sown packets are not survival. |
| R13 | Administrators can see this month's seed machine stock | O02 | A13: packets loaded, collected and left per seed this month, with a warning at a quarter or less. Must be tagged as sample data until a real machine is connected. |

### 7. Annual cycle: an operating template, not a verified Berkeley horticultural calendar

| Month | Possible activity | App record |
|---|---|---|
| January | Review previous plots, actual needs and the annual theme | Existing archives and factual postcards |
| February | Place stories/seed-learning pop-up; collect only for approved work | Announcements and plant learning |
| March | A limited spring sowing event if suitable work exists | New territory, otherwise an observation event |
| April | Observe growth and revisit the same places | Actual progress compared with earlier scans |
| May | Flowering/plant-relationship theme; staff determine any reseeding | Learning postcards without compulsory new collectibles |
| June | End-of-term outcomes and departure recap | Seasonal summary and contribution map |
| July | Low-frequency summer updates; staff handle necessary maintenance | Seasonal news without check-in pressure |
| August | Review stock and plots; prepare autumn events | Next-round announcement; retain old archives |
| September | Welcome-term pop-up and place tour; collect only when appropriate | Easy first-time entry |
| October | An autumn sowing window if supported by the horticultural plan | New contributions and scans |
| November | Post-rain/seasonal observation or approved reseeding | Factual updates and comparisons |
| December | Annual map, collective outcomes and next-year needs review | Yearly recap and shareable cards |

A monthly communication window is consistent; plant replacement is not. All sowing windows depend on approval, actual plots, weather, species and stock. Specific campus monthly plans were not reverified in this task.

### 8. Applying both visual directions

**Botanical Lab provides the operational layer:** readable gray-green surfaces, specimen-like plots, sparse floating labels and rounded bottom sheets; bright accents only for primary actions and selection. Improve the references’ low-contrast white-on-gray text. **Planto provides the emotional layer:** dark backgrounds, selective natural light, fine grass and restrained warm accents in archives, recaps and event branding. Share one typography, spacing and control system rather than mixing palettes arbitrarily.

Suggested foundation: 390px mobile width; 16px body, 14px supporting text, 32–36px page titles; 24px side margins, an 8px spacing base, 24–28px panel corners, and at least 44px touch targets. Final typefaces remain to be selected; the Figma studies use Inter/Cormorant Garamond as substitutes for unverified source fonts. The main journey should prioritize light, readable surfaces; archives may use a dark object-focused view.

Asset list: approved campus map and accessible routes; plot base shapes and IDs; plant identification photos/approved names; honeycomb machine model and dispense states; illustrated sowing steps; actual scans and 2D fallbacks; isolated beautified territory assets; consistent-view seasonal illustrations; dated growth photos; postcard fronts/backs; a small coherent icon set. Complete one event, one plot, one plant and one postcard before expanding the plant library.

### 9. Outcomes and unresolved decisions

Measure valid machine-session-to-collection conversion, collection-to-server-confirmed-sowing conversion, postcard revisit rate among contributors with an available update, staff time for recruitment/onsite explanation/update publishing, and failure reasons. Record denominators and observation windows. Staff observations establish ecological outcomes; clicks do not. Run a small pilot to establish a baseline before setting targets.

Unresolved: actual plots/plants, stock and dispensing interface, shared plots and capacity units, permitted and accessible campus routes, scan SDK/device support, account recovery, and a sustainable staff update cadence. The working proposal uses shared plots with individual participation archives. These proposals are not approved campus operating arrangements.
