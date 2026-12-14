## v0.52 · Pickup before directions
选地后统一领种，确认领取后再导航到所选地块。保存卡支持触摸拖动、松开复位。
All plots follow pickup before directions. Drag the save card to tilt it and release to reset.

## v0.51 · Field routes
回访先导航再扫描，另可进入本月领种流程。手机顶部颜色跟随页面。
Revisits start with directions. Monthly seed pickup is accessible from every field. Mobile chrome follows screen colors.

## v0.50 · Collection & mobile spacing
从收藏进入卡片时按地块、月份和扫描日期定位，修复示例卡片重复。手机地图自适应安全区，卡片和分页点增加留白。
Match Collection scans by plot, month and timestamp to avoid duplicate carousel cards. Fit the mobile map to the safe area and space out the cards and page dots.

## v0.49 · Territory
S09、S10 根据卡片保存的地块和月份锁定植物，季节轴只改变同种植物的模拟状态。售种机仍按月轮换。
The saved plot and month determine the species on both faces. Scrubbing the year changes its seasonal appearance. The machine still rotates seeds monthly.

## v0.48 · Safari 与主屏幕 / Safari and Home Screen
翻卡中点切换可见面，手机底栏与滚动内容分离。手机与演示版各有独立主屏入口。
Card faces swap at the midpoint. Mobile tabs sit outside scrolling content. Mobile and presentation have separate Home Screen launches.

## v0.47 · Presentation
新增 presentation.html 独立英文演示页。左侧按参与者和运营分组，右侧为可交互的手机样机。保留手机和完整评审入口。
Standalone English presentation with grouped Participant and Operator steps and a live phone. Mobile and review remain separate.

## v0.46 · 立体植被 / Volumetric planting
不同株高、冠幅和分枝，立体花冠与花序，草莓使用匍匐株群。所有地块压低土壤高光，侧视按深度遮挡。仍为示意。
Varied branching, crown spread, flower orientation and strawberry runners. All plots use soil highlight compression and depth occlusion. Illustrative scenes.

## v0.45 · Mobile and woodland strawberry
## 中文
新增 mobile.html 手机入口。野草莓卡全年展示同一成年株群的季节示意，冬季叶丛，春季开花，夏季果实。背面不再显示虚构的扫描人。Wickson 土壤压低高光。无真实物候记录。
## English
mobile.html opens the participant experience. Woodland strawberry cards illustrate an established colony through winter foliage, spring flowers and summer fruit. The reverse shows simulated stages without invented contributors. Wickson soil highlights are compressed. These are illustrative seasons.

## v0.44 · O01
## 中文
浅绿底色收窄约 12%，不透明度由 72% 降至 47%。圆点和动效参数保持不变。
## English
The pale green fill is about 12% narrower. Opacity drops from 72% to 47%. Dot sizes and motion settings are unchanged.

## v0.43 · O01
## 中文
根据附近点位的密度与方向调整边缘，收紧孤立点的底色和交互渐变。人数和覆盖面积计算不变。
## English
Tighter contours follow local dot density and direction. Hover colour stays closer to the pointer. Counts and coverage calculations are unchanged.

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

## v0.40 · O01
## 中文
地图总览圆点直径约 4.2 px，局部 7 px，悬浮 9 px。保持原点位与选取范围。
## English
Overview dots measure about 4.2 px across, detail dots 7 px and highlighted dots 9 px. Positions and hit areas are unchanged.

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
每月一个种子主题及指定地块。S02 回访走 S05 → S06 → S08。按地点延续最近一次播种主题，十二月三块地均开花。O01 等高线地图与列表共享月份、选中地块和扫描人数，O02 按月显示库存。plantingPlan 为可替换示例，使用三种点云形态。人数按地块月度统计，跨地块求和。未联网，无真实花期或多人扫描验证。

## English
Each month pairs one seed theme with a field. Return visits follow S02 → S05 → S06 → S08. Each site retains its latest planting. All three bloom in December. O01 map and list share month, field and counts. O02 shows monthly stock. The sample plantingPlan uses three plant forms. Totals sum monthly counts per field. Bloom and community activity are illustrative and offline.

## v0.34 · S09 / S10

全年固定为 1 月至 12 月，初始定位到卡片日期，松手对齐当月扫描日期。保留植被、落叶与粒子，移除动物。

January–December calendar. Start at the card date and snap to each monthly scan on release. Preserve plants, leaves and particles without wildlife.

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

## v0.29 · 实景预览与播种 / Photo preview and sowing

S03/S07 正面慢摆。S07 沿三条压痕打开，落种至颗粒土面，确认按钮改纯色。S06 取代程序树，采用伯克利校方图片与本机单图深度估算，可选照片，仅本页预览。
S03 and S07 use limited front-facing motion. The S07 packet opens into three pieces over soil. S06 renders campus photos or local imports as depth samples for preview only.

Chrome · S03 → S04，S06 → S07 → S08，导入本地照片、三处校园示例、减少动态。tests/test-scan-reveal.mjs 验证进度与重入。未测试真机。
Chrome checked navigation, local import, three campus samples, reduced motion and reveal replay. Physical devices untested.

## S06 · 银白光丝点云 / Silver filaments

仅 S06 叠加程序枝条和垂落光丝，保留 2.6 秒由下向上生成与视角控制，存档数据不变。Chrome 检查生成、重入、减少动态、环绕、缩放、复位和进入 S07。
S06 only. Procedural branches and falling light strands keep the 2.6 s ground-up reveal. Chrome checked replay, reduced motion, orbit, zoom, reset and transition to S07. Saved geometry stays unchanged.

## v0.28 · S03 / O01

S03 顶部改为柔和渐变，移除 Demo 提示，包装自动转速从 0.72 降至 0.50 rad/s。O01 删除底部说明，保留 Sample data。图标与点云参考在独立的 icon-study 目录，未改产品图标或点云。
S03 uses a soft gradient, no demo caption, and slower packet rotation. O01 retains Sample data without the footer. Icon and point cloud studies are separate.

2026-12-13 · Chrome 核对 O01 无尾注、O02 保留尾注，S03 点击卡片 → 包装展示 → S04。未跑全套测试。
Chrome checked both operator footers and the tap-to-navigation path. Full test suite not run.

## v0.27 · S03 感应提示 / Hold Near Reader

参考用户录屏 5–8 秒，固定感应环，手机轻抬并扫光。两侧浅绿点阵。点手机或卡片模拟感应，成功后显示对勾再开仓。未接入真实 NFC。
A fixed reader ring frames a gently rising phone and diagonal highlight. Sage dot waves flank it. Tap the phone or card for simulated confirmation before dispensing.

2026-12-13 · Chrome 普通模式点击手机，减少动态模式点击卡片，均经出种确认到达 S04。未测试真机。
Chrome reached S04 via both paths, with reduced motion on the card path. Physical devices untested.

## v0.26 · 六边形种子包装 / Hexagonal packet

S03 保留 tap 弹层和开仓短片，包装由蜂窝仓弹出后旋转，可拖动。S07 复用包装并保留落种与手动确认。
S03 keeps the tap sheet and drawer clip, then reveals a draggable rotating packet. S07 pairs the packet with falling seeds and manual confirmation.

2026-12-13 · Chrome 普通与减少动态模式下分别验证 S03 tap → 展示 → S04 和 S07 → S08。未跑旧 tests/，未做真机测试。
Checked both transitions in Chrome with and without reduced motion. Legacy tests and physical devices not tested.

## v0.25.1 · 取消卡片悬停下沉 / Hover dip removed

- S09：删除鼠标悬停时整组卡片向指针下沉的效果（用户决定）。其余轮播行为不变。
- English: S09 no longer dips toward the pointer on hover (user decision). The rest of the carousel is unchanged.

验证 / Checks run (2026-12-13): sources pass `node --check` and the build completes; the tilt code and its CSS variables are gone from the sources. Not run: viewing S09 after the change, `tests/`.

## v0.25 · 卡片轮播按参考重调，转盘回正 / Carousel retuned to the reference, dial re-centres

- S09：去掉箭头，改圆点；拖动和甩动换卡，缓出回正；后排卡片更小、上抬；悬停时轻微下沉。参数取自用户给的参考链接（Sink 65 / Settle 40）。
- S11：每月 1 到 3 条记录、各月不同，不再有 4 条；修复拖动后停在旁边不回正的问题；支持触控板横向滚动。
- English: S09 has no arrows, dots instead; drag or flick to turn, easing out to the nearest card; back cards smaller and raised; a slight dip on hover. Values follow the user's reference link (sink 65 / settle 40). S11 holds 1 to 3 records per month, varying by month, never 4; fixed the dial staying off-centre after a drag; horizontal trackpad scroll supported.

验证 / Checks run (2026-12-13): before the fix a real 33px drag on the December disc left the dial off-centre (reproduced, viewed); after it, a scripted drag with a trailing pointer move returned to December (knob offset 0) and a 170px drag settled on January (offset 0). Month counts read 1,2,3,1,3,2,3,1,2,3,1,3. From December S09 showed 3 cards, 3 dots, arrows hidden, page height 852; a scripted 90px drag turned the ring (viewed). Not run: the hover dip viewed, flick feel at real speed, trackpad scroll on the dial, a one-record month in S09, reduced motion, `tests/`.

## v0.24 · 提示框动效与两批界面反馈 / Tap sheet motion and two rounds of UI feedback

- S03 提示框：靠近图标置顶，改为“圆环内手机升起”的循环（看了用户提供的 Apple 钱包录屏后自绘）；顶部散点用机器侧板的颜色并缓慢闪动。
- S02：植物名 17 → 14px；再点标记不再缩放。
- S04：进入时地块名和提示移到标记左侧；路线出现后隐藏地块名。
- S08：点云缓慢自转，可拖动。
- S11：吸附弹簧调软、展开放慢；详情标签上移，不压圆点；每月固定 4 条记录（不足的用其他地块的示例补），S09 轮播随之为 4 张。
- English: S03 tap sheet has the glyph at the top as a looping “phone rising inside a ring” (drawn after viewing the user's Apple Wallet recording) and dots in the machine's panel colours that twinkle. S02 plant name 17 → 14px and no zoom on re-tapping the marker. S04 shows the plot name and hint left of the marker on entry and hides the name once the route shows. S08 point cloud rotates slowly and stays draggable. S11 has a softer spring and slower opening, the detail label clear of the knob, and 4 records every month (samples from other plots fill the gap), so the S09 carousel has 4 cards.

验证 / Checks run (2026-12-13, preview in front): tap sheet viewed at rest; S02 zoom stayed 3.3 after tapping the marker; S04 entry label measured inside the scene (right edge 218 of 345) and viewed; S11 detail bottom 570 vs knob top 579; December showed 4 fields and S09 opened at 1 / 4. Not run: the tap glyph and dots in motion, the spring feel at real speed, S08 rotation viewed (only that the scene mounted), S04 after the route shows, `tests/`.

## v0.23 · 机器页加入“靠近手机”提示框 / Tap sheet on the machine page

- S03：机器亮灯动图（`assets/machine-front.webp`，1.7MB）→ 全屏 “Hold Here to Collect” 提示框 → 点卡片模拟靠近 → 格子弹出动图 → 3D 模型。手机靠近 NFC 的动图（`machine-tap.webp`）已移除。靠近图标自绘：Apple 的 Tap to Pay 图标是其专用素材，且官方 Figma 文件需要先复制到用户账号才能读取，所以没有使用。
- S02：地块标记右移，离植物卡更远。
- index.html 约 7.9MB。
- English: S03 runs the lighting-up clip (`assets/machine-front.webp`, 1.7MB), then a full-screen “Hold Here to Collect” sheet, a card tap standing in for the phone tap, the pop-out clip and the 3D model. The phone-approach clip (`machine-tap.webp`) is removed. The tap glyph is drawn here: Apple's Tap to Pay glyph is reserved artwork, and the official Figma file can only be read after it is duplicated into the user's account. S02's marker moves right, further from the plant card. index.html is about 7.9MB.

验证 / Checks run (2026-12-12, preview in front): S03 opening clip viewed; sheet appeared with “Hold Here to Collect”, Grinnell Natural Area, Yarrow; clicking the card ran through to “Collect your seed packet”; S02 viewed with the marker further right. Not run: the × cancel button, the “Done” state viewed, reduced motion, the other two plots, `tests/`.

## v0.22 · 机器页用上你的动图 / Machine page plays the provided clips

- S03：靠近阶段循环播放手机靠近 NFC 标记的动图（`IMG_8021.gif`），点按钮后播放 39 号格弹出的动图一次（`IMG_8742.gif`，约 4.2 秒），结束后淡出到已弹出状态的 3D 模型。两段动图转成有损 WebP（1.3MB 和 0.6MB）放在 `assets/machine-tap.webp`、`assets/machine-pop.webp`；画面是 636 × 1080 的竖图，在页面里上下被裁掉一部分。第三段（机器整体亮灯，`A1.gif A2.gif A3.gif`，转换后 1.7MB）没有用。index.html 约 7.4MB。
- English: S03 loops the clip of a phone approaching the NFC mark (`IMG_8021.gif`), then plays the clip of cell 39 sliding out once (`IMG_8742.gif`, about 4.2s) and fades to the 3D model in its dispensed state. Both were converted to lossy WebP (1.3MB and 0.6MB) as `assets/machine-tap.webp` and `assets/machine-pop.webp`; they are 636 × 1080 portrait and are cropped top and bottom on the page. The third clip (the whole machine lighting up, 1.7MB converted) is not used. index.html is about 7.4MB.

验证 / Checks run (2026-12-12, preview in front): the tap clip and the pop-out clip viewed playing in S03; the sequence ended on the model with “Collect your seed packet”. A blend-mode rule first made the clips render almost black; found in the screenshot and fixed. Not run: reduced motion, clip timing on a slow device, `tests/`.

## v0.21 · 名称改为 Seeds；机器页先靠近再出种；导航按钮归位；卡片标签不再下跳 / Renamed to Seeds; tap before dispensing; Go button back; card label jump fixed

- 名称：手机顶栏 SEED → SEEDS，种子包标签、评审工作区左上角和页面标题同步改为 Seeds。项目文件夹名、存储键和文档里的旧名没有改。
- S03：先显示手机靠近 NFC 标记的画面（`assets/machine-nfc.webp`，取自你发来的渲染图；收到的是静帧，不是动图），点 “I’ve tapped my phone” 后模型弹出格子。靠近为模拟。
- S04：浮窗压缩，“Go to this spot” 放回浮窗下方；地块标记再右移一点。
- S09：两侧卡片补上顶部地块名一行，切换停住后标题不再下跳。
- English: the phone header reads SEEDS, as do the packet label, the workspace logo and the page title; folder names, storage keys and older docs keep the old name. S03 first shows a phone held to the NFC mark (`assets/machine-nfc.webp`, from the provided render, which arrived as a still rather than an animation); “I’ve tapped my phone” then runs the pop-out on the model. The tap is simulated. S04 has a tighter panel with “Go to this spot” back under it and the marker slightly further right. S09 side cards now include the plot-name line, so the title no longer jumps after a switch.

验证 / Checks run (2026-12-12, preview in front): S03 showed the tap picture, status and button; clicking ran through to “Collect your seed packet”. S04 after tapping the marker: panel 147px tall, button directly under it, route start clear. Header read SEEDS. Not run: switching cards on S09 after the fix, reduced motion, the other two plots, `tests/`.

## v0.20 · 收藏页细颈圆滑、去掉底部说明；浮窗统一在左；机器镜面调亮 / Smooth neck base, footnote removed, popups on the left, brighter mirrors

- S11：删除底部两行说明文字；细颈根部向两侧平滑展开并与转盘相切，去掉尖角。
- S02：植物卡固定在左侧，地块标记移到卡片右侧（原先标记在左、卡片在右）。
- S04：地块标记右移到画面约 3/4 处；“Go to this spot” 从浮窗下方移到右下角、地图按钮上方。
- S03：镜面反射改为浅色天空、右侧偏暗。
- English: S11 loses its two footnote lines and the neck base flares out smoothly, tangent to the wheel. S02 fixes the plant card at the left with the marker to its right. S04 moves the marker to about three quarters across and puts “Go to this spot” at the bottom right above the map controls. S03 mirrors reflect a light sky, darker toward the right.

验证 / Checks run (2026-12-12, preview in front): S02, S04 (after tapping the marker), S11 open state and S03 end state viewed. A shader error from this change made S03 fall back to the old model; found in the screenshot, fixed, and S03 re-viewed with the studio model. S11 height measured at 852. Not run: the other two plots on S02/S04 (only Grinnell viewed), the neck during its growth animation, `tests/`.

## v0.19.1 · 状态栏图标对照 Apple 官方文件重画 / Status icons redrawn against Apple's kit

- 从 Apple 设计资源页进入官方 “Apple iOS 27 UI Kit”（Sketch 在线预览），下载了它提供的素材包（7MB）。素材包里只有键盘、取色器等图片，没有状态栏；官方文件的矢量图层需要 Sketch 账号才能导出，没有登录。因此改为对照在线预览里的 “Status Bars / iPhone 17 Pro / Light Background” 量尺寸后重画：电池改为实心圆角块加右侧小凸点（原先是描边样式），信号四格加圆角并调整高度，Wi-Fi 改为两道粗弧加底部扇形；图标间距 7.5pt。仍是重画，不是 Apple 的原始矢量。
- English: opened Apple's official “Apple iOS 27 UI Kit” (Sketch web preview) from the design resources page and downloaded its asset pack (7MB). The pack holds keyboard and colour-picker images only, no status bar; exporting the kit's vectors needs a Sketch account, and no sign-in was made. The icons were therefore redrawn from measurements of “Status Bars / iPhone 17 Pro / Light Background” in the preview: a solid rounded battery with a nub (was outlined), four rounded signal bars, Wi-Fi as two thick arcs and a wedge, 7.5pt gaps. Still a redraw, not Apple's original vectors.

验证 / Checks run (2026-12-12): S01 status bar viewed in the preview next to the kit's status bar. Not run: dark screens, `tests/`.

## v0.19 · 机器换成工作室的 3D 模型；状态栏按 iPhone 规格重做 / Studio machine model; status bar to iPhone layout

- S03：机器改用你提供的 v54d 模型（WebGL 渲染）。机身全部保留（约 11.4 万个三角形），屋顶植物从约 570 万顶点简化为约 1.2 万个点，橡木贴图用程序纹理代替。出种动画接在这个模型上：扫描线、选中格变亮、抽屉滑出、种子包抬出。可拖动或用左右键旋转。`generate-machine.py` 记录了转换方法；构建后的 index.html 从约 2.3MB 增至约 4.9MB。
- 状态栏：高 54pt，加灵动岛（126 × 37，距顶 11pt），时间和信号 / Wi-Fi / 电池图标各自在两侧区域居中，时间 17pt 半粗。尺寸按 iPhone 15 / 16 的公开规格手工做，没有下载 Apple 的模板文件，所以图标是近似绘制，不是 Apple 原图标。顶栏上移 8px，各页仍为一屏。
- English: S03 uses the provided v54d model, drawn with WebGL. The whole body is kept (about 114k triangles); the planted roof is reduced from about 5.7M vertices to about 12k points; the oak texture is a procedural grain. Dispensing runs on this model: scan line, the chosen cell lights up, its drawer slides out, the packet lifts out. Drag or arrow keys rotate it. `generate-machine.py` records the conversion; the built index.html grew from about 2.3MB to about 4.9MB. Status bar: 54pt tall with a Dynamic Island (126 × 37 at 11pt), time and signal / Wi-Fi / battery icons centred in the side regions, time 17pt semibold. Built by hand to the published iPhone 15 / 16 dimensions; Apple's template files were not downloaded, so the icons are approximations, not Apple's artwork. The header moved up 8px and screens still fit one screen.

验证 / Checks run (2026-12-12, preview in front): S03 loaded the WebGL model with no console errors; the sequence ran to “Collect your seed packet” and the button became “Collected · Show directions ↗”; viewed at rest, mid-sequence and at the end. Content height measured at 852 on S01–S09 and S11 with the new status bar. Not run: dragging the model by hand, frame rate on a phone, the WebGL fallback, reduced motion, status bar on the dark screens viewed, `tests/`.

## v0.18.1 · 参与者各页压到一屏 / Participant screens fit one screen

- S01、S02 地图高度 650 → 604px；S04 地图 610 → 604px；S03 机器场景 490 → 392px 并收紧下方卡片间距；S05、S08 场景 410 → 404px。运营两页（O01、O02）仍在框内滚动。
- English: S01/S02 map height 650 → 604px; S04 map 610 → 604px; S03 machine scene 490 → 392px with tighter spacing around its card; S05/S08 scene 410 → 404px. The two operator pages still scroll inside the frame.

验证 / Checks run (2026-12-12): measured content height in the 852px frame: S01, S02, S03, S04, S05, S08 all 852. S03 and S01 viewed after the change. Not run: S02, S04, S05, S08 viewed after the change; S03 dispensing animation in the shorter scene; `tests/`.

## v0.18 · 无边框真实尺寸样机、档案页深色与按月筛选、细颈回弹 / Bezel-less real-size device, dark month-scoped archive, spring neck

- 样机：393 × 852（iPhone 15 / 16 的逻辑尺寸），去掉描边和内边框，圆角 55，状态栏换成信号 / Wi-Fi / 电池图标，底部加横条；内容超出时在框内滚动，底部导航固定。没有下载 Apple 设计资源里的文件：那里提供的是带机身边框的设计稿，而需求是无边框。
- S09：纯黑底；从收藏页进入时轮播只含该月份的记录（此前会把月份示例卡加进全部记录，所以出现 4 张）；删除 “← Collection”，只留顶部返回键。
- S11：细颈接上时带弹簧回弹，圆点先被向下拉约 7px。
- English: the device is 393 × 852 (iPhone 15 / 16 logical size) with no outline or inner bezel, a 55 radius, signal / Wi-Fi / battery icons and a home bar; longer content scrolls inside with the navigation fixed. Nothing was downloaded from Apple’s design resources: those are design files with hardware bezels, and the request was for no bezel. S09 is on pure black; from Collection its carousel holds only that month’s records (previously a month sample was added to all records, hence 4 cards); “← Collection” is removed. The S11 neck snaps on with a spring and pulls the knob down about 7px.

验证 / Checks run (2026-12-12, preview in front, page visible): content height measured per screen in the 852px frame: S06, S07, S09, S11 fit exactly; S04, S05, S08 exceed by 2–6px; S01/S02 by 46px, S03 by 120px, O01 by 223px, O02 by 23px (these scroll). S11 browse and open states viewed in the new frame. From December: Open card reached S09 at 1 / 3 with three December dates and one visible back control; S09 on black viewed. A sample month (April) opened as a single card, and back returned to S11 on April. Spring values were logged during opening (pull peaked about 5px, cup overshot to about 1.3 then settled at 1); an over-stretch that left the nub 18% too tall was found in that log and fixed afterwards, not re-viewed. Not run: how the snap feels at real speed, scrolling inside the frame by hand, sticky navigation over content on the scrolling screens, 390/430px widths, reduced motion, `tests/`.

## v0.17.1 · 细颈生长方式、样机边框、字号 / Neck growth, device bezel, type size

- S11 细颈：打开时先从转盘向上长出一段（底宽、顶窄），到达圆点后才张开托住圆点；此前是整段沙漏形一起出现。
- S11 内容区左右各留 7px：此前画布的黑色盖住了样机的内描边，看起来超出边框。
- S11 字号调小：标题 32 → 24px，月份 22 → 15px，副文字 12 → 10px，信息条与按钮相应缩小。
- English: the neck now grows up from the wheel as a nub (wide base, narrow tip) and cups the knob only on arrival, instead of appearing as a whole hourglass; the stage keeps 7px each side because the canvas black was covering the device’s inner bezel; type is smaller (title 32 → 24px, month 22 → 15px, secondary 12 → 10px).

验证 / Checks run (2026-12-12, preview in front, page visible): browse state viewed with the bezel intact and the smaller type; a frame at about 47% of opening showed the nub rising from the wheel without the upper cup; the finished open state showed the joined neck. Not run: closing animation, field enlarge in this build, wheel drag, 390/430px, reduced motion, `tests/`.

## v0.17 · 收藏页按参考视频重做 / Collection redone after the reference video

- 在作者公开的 Instagram 帖子上逐帧看了 15 秒参考视频（此前只看到两张静态图）。原设计有两个状态，v0.16 把它们混在了一起：浏览时圆点不与转盘相连，细颈只在打开后出现。
- S11 改为：浏览状态（每月一个黑色大圆横排、深灰底）→ 点开（黑色圆铺满全屏、其他圆点淡出、当前圆点以细颈连到转盘）→ 点地块放大并显示信息 → 进入卡片。
- 之前“纯黑底”改为：浏览时深灰（否则黑色圆看不见），打开后纯黑。
- `taste/dial-navigation` 的说明同步更正（两个状态、打开时长约 400ms）。
- English: watched the 15s reference video frame by frame on the author’s public Instagram post (only two stills had been seen before). The source has two states that v0.16 had merged: the knob is not joined to the wheel while browsing; the neck appears only once a month is open. S11 is now browse (one black disc per month in a row on dark grey) → open (the disc fills the screen, other knobs fade, the current knob joins the wheel) → enlarge a field with its details → card. The pure-black ground now applies to the open state; browse is dark grey so the black discs read. The taste canvas header is corrected.

验证 / Checks run (2026-12-12): browse state viewed for December (3 fields); a real tap on the centred disc opened the month, and the open state (black ground, other knobs gone, neck joined) was viewed. The preview page reported itself hidden during this check, so the animation ran slowly and its speed was not judged. Not run: field enlarge and Open card in the new build, closing by tapping outside, wheel drag and swipe, month change while open, Escape/Enter, 390/430px, reduced motion, touch, `tests/`.

## v0.16 · 播种等待页、转盘按提取的风格重做 / Sowing wait page, dial redone from the extracted taste

- 用 extract-taste 从用户的参考截图提取风格，产出 `taste/dial-navigation/`（8 件：来源、色板、字体、字号、标志画面、旋钮状态、细颈动效、应用示例）。颜色与尺寸用工具量取；字体按肉眼匹配为 Outfit；参考视频被登录弹窗挡住未能播放，动效时长为推断。
- S07：改为等待页，只留撒种一幅循环动画；三步说明删除。
- S11：转盘与圆点改纯色灰、去掉高光；当前月份圆点放大并以细颈连到转盘；地块点云去掉色晕；每个月都有点云（无记录月份用示例记录）。
- English: ran extract-taste on the user’s reference screenshot, producing `taste/dial-navigation/` (8 pieces). Colours and sizes were measured with the tool; the font is matched by eye to Outfit; the reference video sat behind a login wall and was not played, so motion timing is inferred. S07 is a waiting page with the single scatter loop and no steps. S11’s wheel and knobs are flat greys with no highlight, the current knob is larger and joined to the wheel by a neck, field clouds lose their glow, and every month has a cloud (sample records where none exist).

验证 / Checks run (2026-12-12): the skill’s `check` on the canvas reported “No problems” with one note (signature text touches the frame edge, kept on purpose as in the source); I viewed the signature render. Preview in front, page visible: S11 December (3 fields) and April (1 sample field) viewed with the knob, ring and neck; a scripted click on the April field showed “Woodland strawberry · Wickson Natural Area · Sown Apr 6, 2026, 10:40 AM” and Open card reached S09 at 1 / 4 with a dated footer; S07 waiting page viewed. Not run: neck retracting mid-turn (not captured), wheel drag and swipe, paging away from a month sample on S09, S07 → S08 → save, 390/430px, reduced motion, touch, `tests/`.

## v0.15 · 导航分步、自动进入预览、图形化播种、月份转盘 / Stepped navigation, auto preview, graphic sowing, month dial

- S04：进入时无路线，目的地标记放大并脉冲；点标记后步骤浮窗自上而下展开、路线同时绘制，再出现 “Go to this spot” 进入方向层。删除页面底部 “I’m here · Start scanning”（方向层内保留）。
- S05：扫描时有一圈扫过的高亮与进度环，约 2.8 秒后自动进入 S06。
- S07：点云动画换成三幅线条插画（松土 / 撒种 / 覆土轻压），步骤短横线放在插画与文字下方；删除 “Sow your seeds here”。版式参照用户给的 Pinterest 参考（居中插画、标题、说明、短横线分页），改为深色。
- S11：球形收藏空间换成深色全屏月份转盘（用户 2026-12-12 决定，CLAUDE.md 第 5 条相应更新）；地块为悬浮点云，点击放大并显示播种信息，再点进入卡片。
- S09：后方卡片缩到约六成；取消 Preview 卡，改为三条带日期的示例记录（不写入存储）。
- PRD 顶部现行说明整节重写。
- English: S04 shows no route until the enlarged pulsing marker is tapped, then unfolds the steps while the route draws and offers “Go to this spot”; the bottom button is removed. S05 sweeps once and opens S06 by itself. S07 uses three line illustrations with step dashes beneath, after the user’s Pinterest reference, in dark. S11 is a dark full-screen month dial replacing the sphere (user decision 2026-12-12); fields are floating clouds that enlarge on tap and then open the card. S09 back cards shrink to about 60%; Preview cards are replaced by three dated sample records that are never stored. The current PRD section is rewritten.

验证 / Checks run (2026-12-12, preview in front, page visible): S04 real tap on the marker revealed the panel, route element and button; “Go to this spot” opened the direction layer by a scripted click (my real click missed the button, not re-run). S05 scripted press on Start scanning showed the ring and reached S06 unaided. S07 three steps viewed via the dashes. S11: knob click changed month; a field click enlarged it and showed “Yarrow · Grinnell Natural Area · Sown Nov 3, 2026, 3:20 PM”; a real tap opened S09 with dated footers on all three cards. Not run: wheel drag and swipe on S11, three-field month layout (the test data had at most two per month), Escape/arrow keys, auto-advance on S07, 390/430px, reduced motion, touch input, `tests/`. The second Pinterest link (pin 897623769507014321) returned “Too Many Requests”; S11 follows the user’s screenshot of it instead.

## v0.14 · 档案卡环形轮播 / Ring carousel for archive cards

- S09 切换改为环形轮播，参照用户提供的 Bencho Carousel（MIT，bencho.dev/blocks/carousel）的几何关系，用原生 JS 重写，没有引入 React 或任何依赖：卡片排在转动的环上，后面的卡片缩小、略微上移并变暗，层级按前后排序；一次切换约 1 秒，缓入缓出。可点箭头、点两侧露出的卡片、或横向拖动。两侧现在是真实的卡片而不是色块。
- 没有做 Bencho 原版的静止漂浮、指针按压下沉和甩动惯性。
- S09 paging is a ring carousel after the geometry of Bencho’s Carousel block (MIT), rewritten in plain JS with no React or dependency: cards sit on a turning ring, back cards shrink, rise slightly and dim, paint order follows depth; one turn takes about 1s with ease-in-out. Arrows, tapping a side card, or a horizontal drag all turn it. The sides are now real cards instead of blocks.
- Not ported: Bencho’s idle float, pointer sink and throw inertia.

验证 / Checks run (2026-12-12, preview in front, page visible): arrow click turns 1/3 → 2/3 → 3/3 with a mid-turn frame showing the front card moving back-left and the next coming forward; a real tap on the left side card turned to 3/3. Drag: a first real drag followed the pointer but snapped back because of a variable-name bug, fixed afterwards; re-tested with a real drag to the left, which turned 1/3 → 2/3 (Yarrow). No errors from the current build. Not run: 390/430px, reduced motion, touch input, `tests/`.

## v0.13.1 · 留白、展开方向、树与档案卡切换 / Spacing, fan direction, trees and card paging

- S02 植物卡恢复留白；S07 种子稍快；S08 去掉日期上方的线并加底部淡渐变；S11 展开方向随月份位置变化、距离缩短、其他月份保留一部分；每块地的点云加一棵示意树（针叶／高圆冠／宽矮冠）；S09 恢复切换（已保存记录 + 未保存地块的预览卡），正面点云完整显示并可拖拽；滑块缩小；头像深色底。
- S02 plant card spacing restored; S07 seeds slightly faster; S08 rule above the dates removed and a faint bottom gradient added; S11 fan direction follows the month position, shorter distance, other months partly kept; one illustrative tree per field cloud (conifer / tall round canopy / broad low canopy); S09 paging restored (saved records plus preview cards for unsaved fields), front cloud shown whole and draggable; smaller slider thumb; dark avatars.

验证 / Checks run (2026-12-12, preview in front, page visible): S09 shows 1 / 3, the next arrow moves to the Yarrow preview card (“Not saved yet”), the whole cloud with its tree is inside the card; a real drag across the cloud changed yaw −0.45 → 0.17 without paging; reverse face shows the smaller thumb and a dark avatar. S02 card, S08 card and S11 with February open (fields above) and December open (one field, below a lifted month) were screenshotted; no console errors. Not run: a month dragged high to confirm the fan flips below for three fields; S07 seed speed was not re-watched; the three tree shapes were seen for two fields only; 390/430px, reduced motion, `tests/`.

## v0.13 · 反馈整理一轮 / Feedback round

- S02 标记与植物卡左右分开，卡片只留植物名；S03 状态文字更小更细，圆点深色→完成浅色；S04 路线起点与路径调整，地块名不换行；S05 删除演示说明；S06 百分比移到标题右侧；S07 三步说明、种子放慢；S08 卡片调暗、螺旋点带代替平面环并被点云遮挡；S09 单卡隐藏翻页；S11 地块排到月份上方、其他月份让开变暗。
- 点云按植物有三种形态（低矮白花带红果／高杆浅黄花／宽矮橙花），仍由同一份程序化数据变形得到，不是实测扫描。
- “档案切换点不了”的原因：只保存了一条记录时页码是 1/1，箭头没有可切换的对象。现在单卡时不再显示箭头。
- S02 pin and plant card separated, card keeps the plant name only; S03 smaller, lighter status text with a dark dot turning light when done; S04 route start and path adjusted, place name no longer wraps; S05 demo line removed; S06 percentage beside the title; S07 three-step guide and slower seeds; S08 darker card, a spiral dot band occluded by the cloud replaces the flat rings; S09 hides paging for a single card; S11 fields above the month, other months move aside and dim.
- Three cloud shapes by plant, all deformed from the same procedural data; not measured scans.
- Why the archive “could not switch”: with one saved record the counter is 1/1 and the arrows had nothing to switch to. They are now hidden in that case.

验证 / Checks run (2026-12-12, preview in front, page visible, desktop review layout): screenshots of S02 (pin left, card right), S03 (dark dot, then light dot with “Collect your seed pod”), S04 (route from lower left to the pin, clear of the bubble; name on one line), S06 (percentage right of the title), S07 at step 2 with seeds falling, S08 (darker card with the spiral band), S11 with a month open (three fields in an arc above, neighbours dimmed); no console errors. Not run: S05 and S09 single-card were not re-screenshotted; the three cloud shapes were only seen small in the collection; 390/430px, reduced motion, `tests/`.

## v0.12.3 · 浅色保存卡片细化 / Light save card refined

- S08：顶部改为白色信息区，植物名加大到 19px；点云舞台去掉内框，融入卡片底色；空间环加深并拉开间距；日期上方加细线。
- S08: white info panel on top with a 19px plant name; the cloud stage loses its inner box and melts into the card; the volume rings are darker and further apart; a hairline above the dates.

验证 / Checks run (2026-12-12, preview in front, page visible): the refined card renders with the white panel, rings and both buttons; the cloud keeps orbiting (yaw 1.30 → 1.73); a real pointer hover inside the card tilts it about 5° on each axis toward the pointer with the glare at full opacity, and it eases back after the pointer leaves (nearly flat 0.8s later); no console errors. A hover on the card’s rounded corner does not start the tilt. Not run: 390/430px, reduced motion, `tests/`.

## v0.12.2 · 保存卡片按参考图改为浅色 / Save card restyled from the references

- 打开了用户给的三张 Pinterest 参考图（灯光控制卡、Space 10 双屏、Lily fruticosa 植物卡）。S08 卡片改为灰白淡渐变的浅色卡，点云下方一圈实线、上方两圈虚线表示体积。
- Viewed the three Pinterest references. The S08 card is now light with a faint grey-white gradient; one solid ring under the cloud and two dotted rings above suggest volume.

验证 / Checks run (2026-12-12): with the preview in front and animating (122 frames/s measured) — S03 status text changes and the machine sits clear of it; S04 dashes draw on, hold and fade to opacity 0.03 with no dot; S07 seeds leave the top on diverging diagonals (two frames 450ms apart); the S08 cloud orbits (yaw −0.22 → −0.04 in 0.8s). S08 tilt: real pointer hover set ±9° on both axes toward the pointer and cleared on leave; a tilted frame was seen. S09 slide with two cards: outgoing card at −75%, incoming from +75%, ends at rest on the next card. Not observed: the S09 slide and the S08 tilt/glare as continuous motion — the preview had gone back to a background page for those checks, so only start/end values and single frames were read. The new light card was seen in one still frame only. Not run: 390/430px, reduced motion, `tests/`.

## v0.12.1 · 卡片滑动、间距与保存卡片的倾斜交互 / Card slide, spacing and the tilt card

- S09：翻页有滑动（当前卡片滑出，下一张从另一侧滑入）。正面底部信息贴到卡片下沿，已保存显示保存日期和时间；预览卡没有保存日期，显示 “Not saved yet”。
- S03：状态文字缩小到 11px，机器整体下移 30px。
- S04：去掉沿路径移动的光点；虚线显现、停留、淡出，循环播放。
- S07：种子沿斜线散开落下。
- S08：去掉粉绿青光晕、扫描光和点云发光；底色改为淡渐变。倾斜交互参照用户提供的 tilt card 示例：卡片朝指针倾斜，每轴最多 ±12°，高光跟随指针，移开后 0.5 秒回正。卡片内由静态截图改为实时点云，缓慢自动环绕，远处的点更淡以增加纵深。

- S09: paging slides (current card out, next card in from the other side). The front footer sits at the card’s bottom edge; saved records show date and time, previews have no saved date and read “Not saved yet”.
- S03: status text down to 11px; the machine sits 30px lower.
- S04: the travelling dot is removed; dashes draw on, hold, fade and loop.
- S07: seeds fall along diagonals.
- S08: pink/lime/cyan glows, scan light and cloud glow removed; a faint gradient base. Tilt follows the user’s tilt-card reference: the card turns toward the pointer up to ±12° per axis with a following glare and a 0.5s return. The static snapshot inside the card is replaced by a live point cloud that orbits slowly, with far points dimmer for depth.

验证 / Checks run (2026-12-12, local preview on macOS, desktop review layout): build passes (13 screens); S09 front with a saved record shows SAVED date and TIME 22px above the card’s bottom edge; S03 shows the machine lower with the status dot clear of it; the S08 card contains a live canvas and the new base colour; the S04 runner element is gone; no console errors. Not verified: every animation in this entry (S09 slide, S04 fade loop, S07 seed paths, S08 tilt, glare and orbit, S03 text fade). The preview pane was running as a background page during the check, where animations do not advance, so none of them was observed in motion. Also not run: S09 slide with more than one card (only one saved record was present), 390/430px, reduced motion, `tests/` scripts.

## v0.12 · 地块近景、机器状态、导航路径、落种、保存卡片 / Plot close-up, dispenser status, route, seed scatter, memory card

- S01/S02：点浮标直接进入放大视图，去掉底部的说明气泡。S02 推近到 zoom 3.3，标题用地块正式名，浮标旁的卡片显示这块地的种子（图标、植物名、特征）和 “Collect seeds ↗”。原来每块地都显示三种植物的图标，改为只显示本地块的一种。
- S03：状态从底部圆角条移到机器上方，小圆点加文字，切换时文字淡入。
- S04：路径改为圆头虚线的平滑曲线，逐段显现，之后有光点沿路径循环移动。
- S07：种子从顶部中间四散落下（24 粒，落点、时长、旋转各不相同）；去掉缩放控件。
- S08：确认卡片重做为深色玻璃卡，含植物图标、植物名、地块名、播种日期与时间，点云加柔光、扫描光和指针倾斜。

- S01/S02: tapping a marker goes straight to the close-up; the bottom info bubble is removed. S02 pushes in to zoom 3.3, the heading is the official place name, and a card beside the marker shows this field’s seed (icon, plant, traits) with “Collect seeds ↗”. The three-species icon row shown for every field is replaced by the field’s one seed.
- S03: status moves from the bottom rounded bar to above the machine as a dot plus text that fades on change.
- S04: the route is a smooth round-dashed curve that draws itself, then a light dot loops along it.
- S07: seeds scatter from the top centre (24 seeds with varied landing points, timing and spin); zoom controls removed.
- S08: the confirmation card is rebuilt as a dark glass card with plant icon, plant, place, sowing date and time, soft glows, a scan light and pointer tilt.

验证 / Checks run (2026-12-12, local preview on macOS, desktop review layout): build passes (13 screens); a real pointer click on the Wickson marker on S01 opens S02 at zoom 3.3 with the seed card inside the map; “Collect seeds” leads to S03, where the status shows above the machine and ends on “Collect your seed pod”; S04 route is a curved path with the runner’s offset path set; S07 shows 24 scattered seeds and no zoom controls; S08 card shows plant, place, date and time; S02, S03, S04, S07 and S08 inspected by screenshot; no console errors. Not run: the route draw-on and card tilt were not watched in motion; 390/430px; reduced motion; `tests/` scripts.

## v0.11.2 · 只碰一次机器；领种页自动出种 / One tap; seeds dispense automatically

- 流程顺序明确为：在校园里碰一下机器（NFC）→ 打开 S01 地图 → 选地块 → S03 领种 → 步行。碰机器只发生在最开始这一次。
- S03 不再有 “Ready to tap” 和 “Tap to collect seeds”。进入后机器模型靠近，随即自动打开、掉出对应种子；期间按钮显示 “Dispensing…” 且不可点，结束后变为 “Collected · Show directions ↗”。
- 文案：面板说明改为 “The machine is opening for <地块名>.”；状态依次为 Preparing your seeds → Opening the machine… → Your seed pod is dropping… → Collect your seed pod。
- 出种仍是模拟，未接入真实机器或 NFC。原型没有单独的“碰机器”页面，S01 的进入条件里写明了这一步。

- Flow order: tap the machine on campus (NFC) → S01 map opens → choose a plot → S03 collect seeds → walk. The tap happens only once, at the start.
- S03 no longer shows “Ready to tap” or “Tap to collect seeds”. On entry the machine model approaches, then opens and drops the matching pod by itself; the button reads “Dispensing…” and is disabled meanwhile, then becomes “Collected · Show directions ↗”.
- Copy: the sheet reads “The machine is opening for <plot>.”; statuses run Preparing your seeds → Opening the machine… → Your seed pod is dropping… → Collect your seed pod.
- Dispensing is still simulated; no real machine or NFC is connected. The prototype has no separate “tap the machine” screen; the step is stated in S01’s entry rule.

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout): build passes (13 screens); opening S03 with no interaction runs Preparing → Opening → dropping → Collect, with the button disabled until the end; the button then leads to S04; re-entering S03 after collection shows “Seed pod collected” without dispensing again; no console errors. Not run: reduced motion, 390/430px, `tests/` scripts.

## v0.11.1 · 真实地点与植物名；低库存置顶 / Real place and plant names; low stock first

- 地块名由自拟的 Woodland Edge / Creekside Clearing / Sunny Slope 改为伯克利校园正式的三个自然区（1969 年设立，均沿 Strawberry Creek）：A-02 Wickson Natural Area、A-03 Grinnell Natural Area、A-04 Goodspeed Natural Area。内部编号不变。
- 地块说明改为可查证的描述：Wickson 有海岸红杉；Grinnell 包含 Eucalyptus Grove；Goodspeed 紧邻 Faculty Glade。
- A-04 的植物由 California poppy 改为 Sticky monkeyflower；California poppy 未在校园溪流修复资料中查到。Woodland strawberry 与 Sticky monkeyflower 见于 Strawberry Creek Restoration Program 2017 植物指南（仅依据搜索摘要，未通读原文），Yarrow 见于校园原生植物苗圃报道。
- O02 种子按余量比例从低到高排序，Low 在最上面。
- 未做：地图浮标仍在原来的示意位置，没有按三个自然区的真实坐标重新摆放；这些自然区是否允许播种未经校方确认；Collection 月份主题里的植物名（含 California poppy）未改。

- Plot names change from the invented Woodland Edge / Creekside Clearing / Sunny Slope to Berkeley’s three official natural areas along Strawberry Creek (established 1969): A-02 Wickson, A-03 Grinnell, A-04 Goodspeed Natural Area. Internal IDs unchanged.
- Plot descriptions use checkable facts: coast redwoods at Wickson; Grinnell includes the Eucalyptus Grove; Goodspeed is next to Faculty Glade.
- A-04’s plant changes from California poppy to sticky monkeyflower; California poppy was not found in the campus creek-restoration material. Woodland strawberry and sticky monkeyflower appear in the Strawberry Creek Restoration Program 2017 plant guide (per search summary; the guide itself was not read through), yarrow in coverage of the campus native plant nursery.
- O02 sorts seeds by share of stock left, lowest first, so Low is on top.
- Not done: map pins stay at their illustrative positions rather than the areas’ real coordinates; whether sowing is permitted in these natural areas is unconfirmed; the Collection’s monthly plant themes (including California poppy) are unchanged.

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout): build passes (13 screens); O01 lists the three natural areas, O02 lists Sticky monkeyflower (Low) first, then Yarrow, then Woodland strawberry; S04 heading reads Grinnell Natural Area; the full name clipped at the map edge on S01, so map pins show the short form (Wickson / Grinnell / Goodspeed) while headings, cards and operator pages keep the full name; no console errors. Not run: 390/430px, `tests/` scripts.

## v0.11 · 运营端两页；删除明信片与设置 / Two operator pages; postcards and settings removed

- 删除成长明信片（S12）、设置与可访问性（S15），以及页面右上角的 “···” 入口。
- 运营端由四页（活动规划、现场运行、更新与 postcard、成果与下一轮）改为两页，顶部可切换：
  - O01 Fields：开放地块数、播种人数、扫描人数三个汇总；每块地一张卡，显示播种人数、扫描人数、已领种未播种人数。
  - O02 Seed machine：装入、已领、剩余三个汇总；每种种子一张卡，显示对应地块、进度条、剩余与已领包数，余量不超过四分之一标 Low。
- 运营端所有数字都是示例，页面上标注 Sample data，并写明未接入机器或计数。
- PRD、页面规则、HANDOFF、DEV_SPEC 已同步（R11 移出本版，R12/R13 改为这两页的验收）。

- Removed growth postcards (S12), settings and accessibility (S15), and the top-right “···” entry.
- The operator workspace goes from four pages to two, with a switch at the top: O01 Fields (totals plus one card per field: people sowed, people scanned, collected but not yet sown) and O02 Seed machine (totals plus one card per seed: field, progress bar, packets left and collected, Low at a quarter or less).
- Every operator figure is a sample, tagged Sample data on screen with a note that no machine or counter is connected.
- PRD, screen rules, HANDOFF and DEV_SPEC synced (R11 out of this version; R12/R13 now cover these two pages).

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout): build passes (13 screens); review navigation lists S01–S11, O01, O02; O01 and O02 inspected by screenshot; a real pointer click on the Seed machine tab switches to O02; no “···” control in the header and the SEED wordmark stays centred on S01, S03, S09, S11; an old #S12 link falls back to S01; no console errors. Not run: 390/430px, `tests/` scripts (they still reference removed screens).

## v0.10.9 · 保存后直接看到刚存的月份 / Arrive at the saved month

- 从 S08 确认保存进入 Collection 时，视线直接转向刚保存的月份并自动展开，新保存的地块就在眼前；此前落地只看到一月、二月。
- 平时从导航进入不变：月份收起，视角停在上次离开的位置。PRD 与页面规则已同步，并从待定事项中移除这一条。

- Arriving in Collection from an S08 save, the view faces the just-saved month and opens it, so the new field is in front of the participant; previously only January and February were in view.
- Entering from the navigation is unchanged: months closed, last viewing direction kept. PRD and screen rules synced; the item is removed from the open list.

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout): build passes (17 screens); ran S08 → Add to Collection (controls triggered by script) and landed on S11 with December open, centred, showing “Creekside Clearing”; re-entering S11 from S01 shows no month open; no console errors. Not run: reduced motion, 390/430px, `tests/` scripts.

## v0.10.8 · PRD 重写“保存之后” / PRD rewrite of the post-save structure

- 仅文档，无界面变化。PRD 顶部新增现行章节“保存之后的信息层级”，用两层结构说明：收藏空间（月份原地展开）→ 地块卡片（正面我的 / 背面社区扫描）；并声明它覆盖旧版本各节中冲突的说法。
- 正文同步：信息架构图、旅程表的收藏/回访/再参与三行、R08（改为社区扫描与示例数据分开）、R09、R10（标为已移出本版，S13/S14 已删除）。
- 如实标注两处待定：明信片在产品内没有入口；保存后刚存的月份可能不在视野内、卡片翻页跨月份。

- Documentation only, no interface change. The PRD opens with a current section describing the two-level structure after saving: Collection space (months open in place) → plot card (front mine / back community scans), and states that it supersedes conflicting older sections.
- Body synced: architecture diagrams, the collect/return/join-again journey rows, R08 (now community scans vs sample data), R09, and R10 (marked out of this version; S13/S14 are removed).
- Two open items recorded as such: postcards have no in-product entry; the just-saved month may be out of view and card paging crosses months.

验证 / Checks run (2026-12-11): build passes (17 screens); the new section text is present in the built index.html (not opened in the browser). Not run: `tests/` scripts.

## v0.10.7 · Collection 月份原地展开 / Months open in place

- 删除 Collection 的第二层“某月地块”页面。点月份后，视线转向该月，该月的地块点云从月份点云后方散开、陈列在周围，其他月份变淡；仍可拖动环顾。
- 点散开的地块直接打开 S09 卡片；再点月份、点空白处或按 Escape 收起。从卡片返回时回到已展开的该月。
- 有记录的月份显示真实保存的地块名；没有记录的月份显示三个标注 Preview 的示例地块（与此前一致，不计入收藏）。

- Removed the second-level “plots in this month” page. Tapping a month turns the view to it and fans its field clouds out from behind the month cloud into the surrounding space while other months dim; looking around by dragging still works.
- Tapping a fanned-out field opens its S09 card; tapping the month again, empty space or Escape closes it. Returning from a card lands on the opened month.
- Months with records show the saved plot names; months without show three sample fields labelled Preview, as before, never counted as saved.

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout, real pointer clicks): build passes (17 screens); clicking January fans out three Preview fields and dims other months; clicking a field opens the S09 card and “← Collection” returns to January still open; clicking January again closes it; December (one saved record) fans out a single “Creekside Clearing” field; no console errors. Not run: empty-space tap and Escape close, drag while open, 390/430px, reduced motion, `tests/` CDP scripts (their Collection month-page assertions are now stale).

## v0.10.6 · S09 背面改为社区扫描 / Reverse face becomes community scans

- 标题由 “A year in this place.” 改为 “What others scanned here.”，小标改为 COMMUNITY SCANS。
- 去掉月份文字（December 等）；滑轴上移贴近点云。
- 底部新增贡献者信息：拖动滑轴时头像、名字和 “Scanned 日期” 随之变化。目前没有真实多人数据：12 位贡献者是示例并带 Sample 标签，头像是首字母色块而非照片；用户本人记录所在月份显示 You 和真实保存日期。
- 翻面按钮两面统一：都在卡片右上角，同尺寸同样式，图标居中。

- Title “A year in this place.” → “What others scanned here.”; label → COMMUNITY SCANS.
- Month text removed; the rail sits close to the point cloud.
- New contributor footer: avatar, name and “Scanned <date>” change while dragging. There is no real multi-user data: the 12 contributors are samples tagged Sample with initial avatars, not photographs; the month of the user’s own record shows You and the actual saved date.
- One flip control on both faces: top-right, same size and style, icon centred.

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout): build passes (17 screens); flip control measures 40px at 16px from the top-right corner on both faces with the icon centred (0px offset); no month readout in the DOM; dragging to January and May shows sample contributors with dates and the Sample tag, December (the saved record’s month) shows You with the saved date and no tag; no console errors. Not run: 390/430px, reduced motion, `tests/` CDP scripts (the slider assertion on `.season-readout` is now stale).

## v0.10.5 · 浮标点击修复、玻璃气泡按钮、统一页边距 / Marker tap fix, glass bubbles, unified margin

- 修复：S04 的地图浮标实际无法用鼠标或手指点开方向页。v0.8 留下的一条规则关闭了导航地图上浮标的指针事件；此前的检查用脚本触发点击，绕过了这条规则，所以没有发现。现在浮标和旁边的地块名都可点击。
- 按钮与浮层改为柔和玻璃气泡：半透明渐变填充、无描边、20px 圆角（深色页主按钮、方向页按钮、点云缩放控件、地图控件、月份标签、翻面按钮等）；浅色页的黑色主按钮保留实色，仅统一圆角。
- 页边距统一为 20px：状态栏、返回与设置图标、标题、地图/机器/收藏卡片、面板和主按钮左右对齐到同一条线。

- Fix: the S04 map marker could not actually be opened with a pointer. A v0.8 rule disabled pointer events on navigation-map pins; earlier checks triggered the click by script, which bypassed that rule and missed the defect. The marker and its plot label are now tappable.
- Buttons and floating controls are soft glass bubbles: translucent gradient fill, no outline, 20px corners (dark-screen primary actions, direction layer, point-cloud zoom, map controls, month labels, flip controls). The solid black primary on light screens is kept, with matching corners.
- One 20px page margin: status bar, back/settings glyphs, titles, map/machine/collection cards, sheets and primary actions align to the same line on both sides.

验证 / Checks run (2026-12-11, local preview on macOS, desktop review layout): build passes (17 screens); a real pointer click on the S04 “Creekside Clearing” label opens the direction layer (hit-testing now resolves to the pin and its label instead of the map canvas); measured left/right offsets of status bar, back/settings glyphs, title, cards, sheets and primary actions are 20px on S01, S03, S04, S05, S06, S07, S08, S11, S12 and S15; S03, S05 and S06 inspected by screenshot for the new button style; no console errors. Not run: 390/430px, reduced motion, `tests/` CDP scripts.

## v0.10.4 · 查找式方向层与系统字体 / Finder-style direction layer and system typeface

- S04 方向层重做为“查找”式跟随页面：左上 FINDING 与地块名，右上关闭，中央圆环内粗箭头与方位点一起轻微摆动，左下大字读数 “Ahead / to your right”，底部玻璃质感到达按钮。保持灰蓝配色、Escape/关闭/到达与焦点恢复。方向与摆动均为演示，页面内标注 “Demo direction · no live location”，不显示距离。
- 全站字体改为苹果系统字体（-apple-system / SF，非苹果设备回退到系统无衬线）。原 Cormorant Garamond Italic 展示标题不再使用，字体文件仍保留在 assets/fonts；展示标题改为正体半粗并相应缩小字号。

- S04’s direction layer is now a finder-style follow page: FINDING label and plot name top-left, close top-right, a thick arrow and bearing dot swaying gently inside a centred ring, a large “Ahead / to your right” readout bottom-left and a glass arrival action. Slate palette, Escape/close/arrival and focus restore are kept. Bearing and sway are simulated and labelled “Demo direction · no live location”; no distance is shown.
- All text uses the Apple system typeface (-apple-system / SF, falling back to the platform sans elsewhere). The Cormorant Garamond Italic display titles are no longer used (font file kept in assets/fonts); display titles are upright semibold at reduced sizes.

验证 / Checks run (2026-12-11, local preview on macOS, 1280px desktop review layout): build passes (17 screens); tapping the S04 marker opens the new layer with FINDING / plot name / readout / demo note, Escape closes it; computed font family is the system face on every element of S01–S12 and S15 with no text overflow detected; S01, S02, S03, S04, S09 (both faces) and S12 inspected by screenshot; no console errors. Not run: 390/430px, reduced motion, non-Apple platforms, `tests/` CDP scripts.

## v0.10.3 · 英文地块名、整屏黑色流程、滑轴 / English plot names, dark capture flow, slider

- 地块显示名改回英文（用户 2026-12-11 决定，取消 v0.10 的中文名）：A–02 Woodland Edge、A–03 Creekside Clearing、A–04 Sunny Slope。仍是描述名而非正式地名；内部 ID 与存储不变。
- S05、S07、S08 采用与 S06 相同的整屏黑色空间：透明场景、无浅色面板、浅色文字。S05 点阵改为浅色点；S07/S08 点云使用深色空间配色。S08 确认层改为深色，档案卡保持浅色；S08 标题改为单行。
- S05–S08 的主按钮（含 S06 的 Start sowing 和 S08 的 Add to Collection）改为玻璃质感。
- 季节滑轴（S09 背面 / S10）：轨道 12px → 4px；滑块 38×30、圆角 16 → 22×28、圆角 7。

- Plot labels are English again (user decision 2026-12-11, withdrawing the v0.10 Chinese labels): Woodland Edge, Creekside Clearing, Sunny Slope. Still descriptive, not official names; internal IDs and storage unchanged.
- S05, S07 and S08 use S06’s full-phone dark space: transparent scene, no light sheet, light text. S05 dots are light; S07/S08 point clouds use the dark-space palette. S08’s confirmation layer is dark while the memory card stays light; the S08 title is one line.
- Primary actions on S05–S08 (including Start sowing and Add to Collection) are glass.
- Season slider (S09 reverse / S10): rail 12px → 4px; thumb 38×30 radius 16 → 22×28 radius 7.

验证 / Checks run (2026-12-11, local preview, 1280px desktop review layout): build passes (17 screens); S05, S06, S07, S08 render on the dark full-phone background with glass primary buttons; S08 hovering card shows “Creekside Clearing” on a dark confirmation layer and nothing is written before confirmation; season rail computes to 4px with the narrower thumb; no CJK characters in the phone on S01–S12 and S15; map pins read Creekside Clearing / Woodland Edge / Sunny Slope; no console errors. Not run: 390/430px, reduced motion, `tests/` CDP scripts (test-product-v10.mjs still contains a “save card Chinese” assertion that no longer matches).

## v0.10.2 · S08 文案 / Save-screen copy

S08 确认前的说明原为 “Your contribution stays saved while the model is prepared.”，与“确认后才保存”矛盾。现改为小标题 “Review before you save” 与说明 “See your memory card first. Nothing is saved until you add it to your Collection.”；页面标题由注册表名 “Generate and save archive” 改为 “Keep this memory.”。按钮文字、悬停确认、取消不写入和存储逻辑均未改动。

S08’s pre-confirmation copy previously implied the contribution was already saved. It now reads “Review before you save” / “See your memory card first. Nothing is saved until you add it to your Collection.”, and the title is “Keep this memory.” instead of the registry name. Button labels, hover confirmation, cancel behaviour and storage are unchanged.

验证 / Checks run (2026-12-11, local preview, desktop review layout): build passes (17 screens); S08 shows the new title on two lines, one-line heading and two-line body with no orphan word; Save to collection still leads to the hovering card; Not yet returns to S08 with nothing written to storage; no console errors. Not run: 390/430px, reduced motion, `tests/` CDP scripts.

S07 标题 / S07 title: 页面标题由注册表名 “Sowing guidance” 改为 “Into the soil.”；面板内容、落种动画与下一步不变。The S07 title now reads “Into the soil.” instead of the registry name; sheet content, seed-fall animation and next step are unchanged. Checked (2026-12-11, local preview, desktop review layout): title renders on one line, replay restarts the seed-fall, “I have finished sowing” still opens S08, no console errors. Not run: 390/430px, reduced motion, `tests/` CDP scripts.

## v0.10.1 · S09 正面清理 / Territory front cleanup

S09 正面删除每卡重复的 “LOCATION · Strawberry Creek” 通用地点行和底部重复的植物名。正面现在只有：地块中文名、一次植物名、点云、保存日期（未保存显示 Illustrative preview）与翻面按钮；点云区域高度由 245px 增至 300px 以接收腾出的空间。背面、翻转、横滑、存储结构均未改动。

S09 front no longer repeats the generic “LOCATION · Strawberry Creek” row or the plant name in the footer. It now shows only the Chinese plot name, the plant name once, the point cloud, the saved date (Illustrative preview when unsaved) and the flip control; the point-cloud area grows from 245px to 300px. Reverse face, flip, swipe and storage are unchanged.

验证 / Checks run (2026-12-11, 1280px desktop review layout, local preview): build passes (17 screens); unsaved preview shows 3 visible text items with no overflow; with two injected test records the saved date renders, flip to reverse and back works with focus on the visible control, no console errors; test records removed afterwards. Not run: 390/430px layouts, reduced motion, `tests/` CDP scripts.

翻页计数修正 / Paging fix: 直接进入 S09（侧栏或 #S09）且有多条记录时，卡片索引现在与显示的最新记录对齐，计数不再固定为 “1 / N”，下一张不会停在同一条。Direct entry to S09 now aligns the card index with the latest record shown, so paging no longer reads “1 / N” for it and next/previous move correctly.

验证 / Checks run (2026-12-11, local preview): with three injected test records, direct entry shows the latest as “3 / 3”; next cycles 1 → 2 → 3 and previous returns to 2, each with its own plot name and date; opening November’s card from Collection shows “2 / 3”; with no records the three previews page 1 → 2; no console errors; test records removed. Not run: 390/430px, reduced motion, `tests/` CDP scripts.

仍未处理 / Still open: a preview card opened from an empty month while other months hold saved records pages through the saved records (month scope vs all-records scope, as noted in HANDOFF §7).

## v0.10 · 批注修订 / Annotation refinements

S03 NFC event replaces station scan wording; browser button simulates NFC. S04 destination marker opens an accessible large-arrow layer (close/Escape/arrival), with a fixed illustrative bearing, no live positioning or distance claims. S06 immersive black preview preserves the 2.6s reveal. S08 uses a unified light card. S09 retains only the month and glass seasonal slider. Chinese descriptive plot labels replace visible IDs; stable IDs remain in storage. Labels are proposed, not official place names.

## v0.9.2 · Inside the collection

Camera at the origin, monthly clouds on a surrounding spherical shell; 68° horizontal field of view, near-plane and viewport culling. Initial view contains two months. Pointer/arrow keys control viewing direction, with pitch limits and preserved view on return. Clouds remain illustrative geometry.

## v0.9.1 · Restore S06 scan reveal

恢复扫描预览进入时从地面到植被顶部的 2.6 秒逐层生成动画。S05 纯点阵等待保持不变；不修改 S06 的下一步按钮。减少动态效果时立即显示完整点云。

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

# v0.5 · 2026-12-10

## 中文

地图默认镜头调整为近景斜视；Contour 采用抬升独立线层与稀疏白色点，开启时轻微上浮。三个点位均可打开玻璃浮层并聚焦。B 版木柜按 Figma 图纸重建为可转动模型，加入连接扫描、出种和确认流程。S04 为领种后到达引导，S05 为逐步扫描。

## English

Adjusted the opening atlas camera to a closer oblique view. Contours use an elevated line layer with sparse white points and a small lift on activation. All three markers open glass detail popups and focus the map. Reconstructed machine B from Figma as a rotatable cabinet with connection scanning, dispensing and confirmation. S04 guides arrival after collection; S05 progressively captures the terrain.

---

# v0.4 · 2026-12-10

## 中文

修复标题区固定高度及面板负间距；主页面固定英文。S01/S02/S04 使用同一伯克利航拍+81×81高程网格，提供环绕、缩放、等高线开关、展开视图。S08 增加聚拢/成卡/收入收藏动效和本机幂等保存，S11 增加空状态。植物点云保留三维地面，加入边缘碎片。

## English

Removed fixed title height and negative panel overlap; product screens stay English. S01/S02/S04 share Berkeley aerial imagery and an 81×81 elevation grid with orbit, zoom, contours and expanded view. S08 adds gather/card/collection animation and idempotent local saving; S11 has an empty state. Botanical points retain volumetric ground with peripheral fragments.

---

# v0.3 / 2026-12-10

- 产品页面固定英文；评审区语言独立切换。All product screens stay English; review language switches independently.
- 替换二维图像浮雕：XZ 平面土壤、Y 方向草/枝叶/花，35,423 个三维点。Replace the image relief with 35,423 volumetric points: XZ soil and Y-up vegetation.
- 水平旋转不限角度，俯仰限制为舒适观看范围；保留缩放和复位。Unrestricted horizontal orbit, comfortable tilt bounds, zoom and reset.
- 当前模型为程序化植物空间示意，不是照片的真实扫描重建。This is a procedural botanical study, not measured reconstruction of the photograph.

# v0.2 / 2026-12-10

- 浅色毛玻璃、黑色点云视窗；选中文字实际字体为 Cormorant Garamond Italic。Light glass UI, black scan viewports; verified selected font is Cormorant Garamond Italic.
- 22,443 个图像采样点，加演示深度；支持拖拽旋转、缩放、键盘和复位。22,443 image-sampled points with illustrative depth; drag, zoom, keyboard and reset controls.
- 源文件拆分到 src/，build.py 统一生成；新增 Claude 交接约定。Split sources and unified build, with Claude handoff conventions.
- 旧版本保留 index-v0.1.html。Previous version retained as index-v0.1.html.

# v0.1 / 2026-12-10

## 本轮 / This revision

- R01–R13 / S01–S15 / O01–O04：建立完整流程与双语规则。Complete flow and bilingual rules.
- 明确机器扫码与土地扫描。Distinguish machine entry from ground capture.
- 取消维护续期与抢地排行榜。Remove maintenance expiry and territorial rankings.
- 两套视觉分析导入 Figma；文字结构可编辑，植物素材为独立位图。Import both visual studies into Figma with editable text/structure and separate raster artwork.
- 工作区为本地点击演示，未连接硬件、账号、地图、真实扫描、推送。Local clickable demonstration; hardware, accounts, maps, real scanning and notifications are not connected.

## 待决定 / Decisions pending

实际地块与物种、容量单位、硬件接口、扫描 SDK、隐私期限、管理员更新频率。Actual plots/species, capacity units, hardware interface, scan SDK, retention and staff update cadence.

## 验证 / Validation

执行结果见 VALIDATION.md。Executed checks are recorded in VALIDATION.md. Integration acceptance is not claimed.