# Screen specifications / 页面规格

Generated from screens.json. Edit screens.json, not this file.

## 中文

### S01 / 活动地图 / R01

- **entry**: 用户在校园里看到机器，用手机碰一碰（NFC）后直接打开本页；这是全流程唯一一次碰机器。回访用户也可直接打开 App。
- **hierarchy**: 固定初始相机 yaw −0.35 / pitch 0.72 / zoom 1.5 和屏幕平移；完整三维地形，无 CSS 裁切遮罩。拖拽环绕后可复位。 点地块浮标后直接进入 S02 放大视图，不再弹出底部说明气泡。 Sow 标记本月播种地，其他地点可回访。
- **cta**: 查看地块
- **exception**: 活动关闭/无名额时显示本轮成果和下一次动态；不允许领种
- **next**: S02

### S02 / 推荐地块 / R02

- **entry**: 从地图点击已批准且可参与的地块
- **hierarchy**: 地图放大至 3.3，左侧卡片显示本地块最近一次播种主题。仅本月指定地块可领种，其他地块直接进入 S05。
- **cta**: 领种或回访扫描
- **exception**: 名额冲突保留活动上下文，推荐另一个可用地块；不过度选择
- **next**: S03

### S03 / 机器领种 / R03

- **entry**: 在 S02 确认地块之后；人仍在机器前
- **hierarchy**: Hold Near Reader 顶部柔和渐变，感应环内手机轻抬、斜光扫过。点击手机或卡片出现对勾，随后开仓。开仓短片 → 蜂窝抽屉推出 → 六边形纸浆包装弹出并正面悬浮慢摆，可拖动。确认领取后进入导航。 仅发放本月主题种子。 领种卡植物名单行显示，字号上限 26px。
- **cta**: 取种并查看方向
- **exception**: 模拟出种。出种时禁用确认，离页停止动画，已确认后不重复出种。减少动态时直接展示包装。
- **next**: S04

### S04 / 步行导航 / R04

- **entry**: 领取确认后，目标地块固定
- **hierarchy**: 方向层采用“查找”式布局：左上 FINDING 与地块名、右上关闭、中央圆环与随方位点轻摆的大箭头、左下大字方向读数与 Demo direction 标注、底部到达按钮。点击地图浮标打开大箭头方向层；可关闭回地图或确认到达后开始扫描。箭头为固定方向示意，无实时定位、距离或朝向传感器。 （v0.12）路径为圆头虚线的平滑曲线，从起点逐段显现，之后一个光点沿路径循环移动示意方向。路径是示意，不是真实路线。 （v0.12.1）去掉沿路径移动的光点；虚线逐段显现、停留、淡出，循环。 （v0.13）路线起点移到左下，绕开步骤气泡和地块标记；地块名不换行。 （v0.15）进入时不显示路线：只有放大、带脉冲与 “Tap for the route” 提示的目的地标记。点标记后步骤浮窗自上而下展开、虚线路线同时绘制，随后浮窗下方出现 “Go to this spot”，点它进入方向指引层；“I’m here · Start scanning” 只在方向层。页面底部黑色按钮已删除。 （v0.20）地块标记右移（约在画面 3/4 处）；“Go to this spot” 移到右下角、地图按钮上方，不再压住路线起点。 （v0.21）浮窗压缩（高约 147px），“Go to this spot” 放回浮窗正下方，路线起点在其下方不被遮挡；取代 v0.20 的右下角位置。 （v0.24）进入时地块名和 “Tap for the route” 改到标记左侧，不再被右边缘裁掉；路线显示后隐藏地块名（浮窗里已有）。
- **cta**: 我已到达，开始扫描
- **exception**: GPS 拒绝/漂移：地标图、文字路线和实体地块编号；可求助，不凭 GPS 自动认定到达
- **next**: S05

### S05 / 扫描土地 / R05

- **entry**: 到达指定地块或从 S02 回访
- **hierarchy**: 点 Start scanning 后仅请求摄像头，现场取一帧，在本机估算深度，随后关闭摄像头。界面保留点阵。不可用时标明示例。
- **cta**: 开始扫描／查看预览
- **exception**: 本地模拟未调用真实相机；减少动态模式保留开始与确认步骤，但跳过扫描动画。
- **next**: S06

### S06 / 扫描预览 / R05

- **entry**: 扫描或替代记录产生
- **hierarchy**: 地块由下往上生成，扫描环淡出，外围粒子轻移。十二月三块地都开花。回访可直接进入 S08。 v0.45 野草莓例外，冬季保留低矮叶丛，背面展示同种植物的季节模拟。
- **cta**: 开始播种或保留回访扫描
- **exception**: Wickson 采用校园地图局部。溪岸与草坡为未核实位置的参考图，暂用于 Grinnell 和 Goodspeed。形状、土层和高度仅示意。相机不可用时使用示例地块。
- **next**: S07

### S07 / 播种指引 / R06

- **entry**: 地块记录已保存或跳过扫描
- **hierarchy**: 包装沿压痕撕开，播撒一次后停住，等待用户确认。
- **cta**: 我已完成播种
- **exception**: 用量/深度未配置则不开放该活动；用户确认只是自述，不能宣称 AI 已验证种植
- **next**: S08

### S08 / 生成并保存档案 / R07

- **entry**: 确认播种或选择保留回访扫描
- **hierarchy**: 浅色确认卡展示植物、地块与本机时间，区分播种和回访。地块静止，粒子轻移，确认后加入收藏。
- **cta**: 保存到收藏
- **exception**: 确认前无超时自动保存；取消不写入。减少动态仍需确认。按地块、月份、年份去重；存储失败标记仅本次会话。
- **next**: S11

### S09 / Territory 档案 / R07

- **entry**: 从完成页或收藏打开
- **hierarchy**: 正反面卡片；正面仅地块英文描述名、一次植物名、点云、保存日期（未保存显示 Illustrative preview）与翻面按钮，不显示通用地点标签；背面为“社区扫描”：标题 What others scanned here.、点云、紧贴点云的细轨滑轴（不显示月份文字）、底部随拖动变化的贡献者头像、名字与扫描日期。两面的翻面按钮位置与样式一致（右上角）。贡献者为示例数据并标注 Sample；用户本人记录所在月份显示 You 与真实保存日期。点云变化是模拟，不是真实的多人扫描或生长记录。 （v0.12.1）翻页时当前卡片滑出、下一张从另一侧滑入。正面底部贴卡片下沿：已保存显示 SAVED 日期与 TIME 时间；未保存显示 PREVIEW · Not saved yet。 （v0.13）只有一张卡片时隐藏翻页箭头、页码和两侧预览。 （v0.13.1）翻页列表为已保存记录加上尚未保存地块的预览卡，因此始终可以切换（取代 v0.13 的单卡隐藏）；正面点云缩小并抬高视角以完整显示，可直接拖拽旋转，拖拽点云不会翻页；背面滑块缩小，头像统一深色底。 （v0.14）切换改为环形轮播：卡片排在一个转动的环上，前面的卡片缩小并退到后方，下一张转到前面，约 1 秒；可点箭头、点两侧露出的卡片或横向拖动卡片。取代 v0.12.1 的滑出滑入。 （v0.15）后方卡片缩到约六成并更暗；不再有 Preview 卡，未保存的地块由三条带日期的示例记录补上（不写入存储、界面不标注）。 （v0.18）页面底色改为纯黑，卡片保持浅色。从收藏页进入时，轮播只包含该月份的记录（只有一条时隐藏翻页）；直接进入时包含全部记录。只保留顶部一个返回键，“← Collection” 删除，返回键回到收藏页的该月份。 （v0.21）修复：切换卡片时两侧卡片缺少顶部地块名一行，停住后标题会下跳；现在两侧卡片也带这一行。 （v0.25）轮播按参考（Bencho Carousel，Sink 65 / Settle 40）重调：去掉左右箭头，底部改为圆点指示；拖动约 140px 转一张，松手按速度带一点惯性后用约 0.7 秒缓出停到最近一张；后排卡片缩到一半大小并上抬；鼠标悬在正面卡片上时整组向指针处轻微下沉（最大约 8.5°，减少动态模式和触屏不启用）。从收藏页进入时卡片数等于该月记录数（1 到 3 张）。 （v0.25.1）取消悬停下沉效果（用户决定 2026-12-13）。 正反面预渲染，同分辨率切卡。两面点云均可拖动，卡片留白处切卡。新记录从播种月裸土开始。 全年固定为 1 月至 12 月，初始定位到卡片日期，松手对齐当月扫描日期。保留植被、落叶与粒子，移除动物。 按地点与月份查找最近播种主题。十二月三块地都显示示意花朵。 v0.45 野草莓例外，冬季保留低矮叶丛，背面展示同种植物的季节模拟。 各株分枝、冠幅、花向不同，旋转时按深度遮挡。
- **cta**: 翻卡／季节滑轴／返回收藏
- **exception**: 季节为气候启发模拟，不能修改已保存的日期或记录；未保存显示 Preview。隐藏面不可聚焦，减少动态模式直接切面。
- **next**: S11

### S10 / 季节预览 / R08

- **entry**: 由档案打开
- **hierarchy**: 全年固定为 1 月至 12 月，初始定位到卡片日期，松手对齐当月扫描日期。保留植被、落叶与粒子，移除动物。 按地点与月份查找最近播种主题。十二月三块地都显示示意花朵。 v0.45 野草莓例外，冬季保留低矮叶丛，背面展示同种植物的季节模拟。
- **cta**: 拖动时间轴或返回正面
- **exception**: 季节为气候启发模拟，不能修改已保存的日期或记录；未保存显示 Preview。隐藏面不可聚焦，减少动态模式直接切面。
- **next**: S09

### S11 / 我的收藏 / R09

- **entry**: 持久入口：收藏；完成流程后返回
- **hierarchy**: （v0.17，按参考视频重做，取代此前各版）两个状态。浏览：深灰底，每个月一个黑色大圆横向排开，当前月份居中、相邻月份被屏幕边缘切掉；圆内悬浮该月地块点云（最多三团）；底部灰色转盘边缘 12 个月份圆点，正上方为当前月份（稍大、带描边），此时不与转盘相连；拖转盘、点圆点、左右滑动或方向键换月。打开：点居中的圆（或再点当前圆点、按 Enter），黑色圆放大铺满全屏，点云变大散开，其他圆点淡出，当前圆点以细颈连到转盘。打开后点一团点云：居中放大并显示植物、地块、播种日期与时间；再点或点 Open card 进入 S09。点空白或 Escape 逐级退回。每个月都有点云（无记录月份用不写入存储的示例记录）；点云无色晕，背景不染色。 （v0.17.1）细颈改为从转盘向上长出的一段（底宽、顶窄），长到圆点下方后才张开托住圆点；内容区左右各留 7px，不再盖住样机边框；标题 24px、月份 15px、副文字 10px。 （v0.18）细颈带弹簧回弹：圆点先被向下拉约 7px，细颈接上后略微过冲再回正。 （v0.20）删除底部两行说明文字（操作说明仍在读屏标签里）；细颈根部改为向两侧平滑展开并与转盘相切，不再有尖角。 （v0.24）细颈弹簧调软（刚度 210 → 95，阻尼 13 → 10.5），圆点下拉 7 → 11px，展开过渡放慢；详情标签上移 40px 并把第二行限制为一行，不再压住月份圆点。每个月固定显示 4 条记录：用户自己的加上其他地块的示例记录补足（示例不写入存储）；从收藏页进入 S09 时轮播即为这 4 张。 （v0.25）每月记录数改为 1 到 3 条且各月不同（[1,2,3,1,3,2,3,1,2,3,1,3]，用户自己的优先，不足用其他地块的示例补，同月不重复地块），不再有 4 条。修复拖动后不回正：松手后紧跟的一次指针移动会把目标改回拖动位置，现在松手即锁定并吸附到最近月份；指针在按键已松开时移动、失去指针捕获也会触发回正；新增触控板横向滚动换月，停止滚动后吸附。 月份转盘与档案使用相同的地块。个人播种记录从裸土开始，示例以年初为生长起点。 按地点与月份查找最近播种主题。十二月三块地都显示示意花朵。 v0.45 野草莓例外，冬季保留低矮叶丛，背面展示同种植物的季节模拟。
- **cta**: 转动月份、打开月份、点开地块、打开卡片
- **exception**: 空态展示活动入口；地块改造时保留旧档案；不以未维护为由清空收藏
- **next**: S09

### O01 / 地块总览 / R12

- **entry**: 管理员打开运营端
- **hierarchy**: 一人一点，浅绿色块沿点阵密度和方向自然连接，稀疏处收窄。悬浮或滑动时在色块内局部显现深浅绿渐变，移开复原。放大地块可查看最近点位的扫描人数、植物主题与日期。色块仅表示分布，面积按有记录的 5 米格去重。月度柱状图可切换月份。
- **cta**: 选择地块、月份或查看库存
- **exception**: 示例排期、点位和统计，未接入真实设备或多人数据。
- **next**: O02

### O02 / 种子机库存 / R13

- **entry**: 从地块总览切换
- **hierarchy**: 每月一种主题和一个指定地块。显示装入、领走、剩余包数及六边形库存图。剩余不超过 25% 时提示低库存。 右上月份选择器与 O01 共享月份。
- **cta**: 切换到地块
- **exception**: 示例排期、点位和统计，未接入真实设备或多人数据。
- **next**: O01

## English

### S01 / Event map / R01

- **entry**: The participant sees the machine on campus and taps it with their phone (NFC), which opens this screen; this is the only tap in the whole flow. Returning participants can also open the app directly.
- **hierarchy**: Fixed initial camera yaw −0.35 / pitch 0.72 / zoom 1.5 with screen translation; complete 3D terrain without CSS masks. Orbit and reset remain available. Tapping a field marker goes straight to the S02 close-up; no bottom info bubble. Sow marks the assigned site. Other fields are open for return scans.
- **cta**: View plot
- **exception**: When closed or full, show outcomes and future updates; disable collection
- **next**: S02

### S02 / Recommended plot / R02

- **entry**: Select an approved, available plot from the map
- **hierarchy**: Zoom to 3.3. The card shows the latest planting for this site. Only the assigned field offers seeds. Other fields go directly to S05.
- **cta**: Collect seeds or scan this field
- **exception**: On conflict, preserve event context and recommend another available plot; keep choice simple
- **next**: S03

### S03 / Collect seeds / R03

- **entry**: After confirming a plot on S02; the participant is still at the machine
- **hierarchy**: Hold Near Reader uses a soft wash of color above a phone lifting under a diagonal highlight. Tap the phone or card for a checkmark. Watch the drawer open and the hexagonal packet spring forward and rock slowly with the front facing you. Drag to rotate. Confirm collection to navigate. Dispense only this month’s featured seeds. The reader card uses a single line for the plant name at up to 26px.
- **cta**: Collected · Show directions
- **exception**: Simulated dispensing. Confirm only when ready. Stop on exit and skip dispensing after collection. Reduced motion shows the packet immediately.
- **next**: S04

### S04 / Walking navigation / R04

- **entry**: After collection confirmation; target plot fixed
- **hierarchy**: Finder-style layout: FINDING label and plot name top-left, close top-right, centred ring with a gently swaying arrow and bearing dot, large direction readout bottom-left with a Demo direction note, arrival action at the bottom. Tap marker for a large-arrow overlay; close to return or start scanning on arrival. Fixed illustrative bearing; no live location, distance or heading sensor. (v0.12) The route is a smooth curve of round-capped dashes that draws itself from the start, then a light dot travels along it on a loop to show direction. The route is illustrative, not a real path. (v0.12.1) The travelling dot is removed; the dashes draw on, hold, fade out and repeat. (v0.13) The route starts lower left and stays clear of the steps bubble and the pin; the place name does not wrap. (v0.15) No route on entry: only the enlarged, pulsing destination marker with a “Tap for the route” hint. Tapping it unfolds the step panel top-down while the dashed route draws, then “Go to this spot” appears under the panel and opens the direction layer; “I’m here · Start scanning” lives only there. The black button at the page bottom is removed. (v0.20) The plot marker moves right (about three quarters across); “Go to this spot” moves to the bottom right above the map controls, clear of the route start. (v0.21) The panel is tighter (about 147px tall) and “Go to this spot” is back directly under it, with the route start clear below; replaces the v0.20 bottom-right position. (v0.24) On entry the plot name and “Tap for the route” sit to the left of the marker, no longer clipped at the right edge; once the route shows, the plot name is hidden (the panel already names it).
- **cta**: I’m at the plot · Start scanning
- **exception**: If GPS is denied/inaccurate, use landmark images, written directions and physical plot ID; offer help, not automatic arrival claims
- **next**: S05

### S05 / Scan the ground / R05

- **entry**: Arrive at the assigned field or revisit from S02
- **hierarchy**: Start scanning requests video only. A single frame is processed locally and the camera stops. The dot field stays visible. Fallback is identified as sample ground.
- **cta**: Start scanning / Review scan
- **exception**: Local simulation does not access a real camera. Reduced motion preserves start and review actions but skips the animated scan.
- **next**: S06

### S06 / Scan preview / R05

- **entry**: Scan or fallback record available
- **hierarchy**: Build the field from the ground up, fade out the ring and keep the outer particles drifting. All three fields bloom in December. Return scans go directly to S08. v0.45 exception for woodland strawberry: low winter foliage and a simulated annual cycle of the same species.
- **cta**: Start sowing or keep this scan
- **exception**: Wickson uses a campus map crop. Creek and meadow samples stand in for Grinnell and Goodspeed. Locations unverified. Shape, soil and height are illustrative. Sample ground is used when capture is unavailable.
- **next**: S07

### S07 / Sowing guidance / R06

- **entry**: Plot record saved or scanning skipped
- **hierarchy**: Packet opens along its seams. Seeds fall once and the scene holds for manual confirmation.
- **cta**: I have finished sowing
- **exception**: Do not publish an event without instructions; user confirmation is self-reported, not AI-verified planting
- **next**: S08

### S08 / Generate and save archive / R07

- **entry**: Confirm sowing or keep a return scan
- **hierarchy**: A light card shows the plant, field and local time for a sowing or return scan. The plot stays still while particles drift. Save only on confirmation.
- **cta**: Save to collection
- **exception**: No timed auto-save before confirmation. Cancel writes nothing. Reduced motion still requires confirmation. Deduplicate by plot, month and year; storage failure is labeled session-only.
- **next**: S11

### S09 / Territory archive / R07

- **entry**: Open from completion or collection
- **hierarchy**: Two-sided card; front shows only the English descriptive plot name, the plant name once, point cloud, saved date (Illustrative preview when unsaved) and flip control, with no generic location label; reverse is “community scans”: title What others scanned here., point cloud, a thin rail close to the cloud with no month text, and a footer whose contributor avatar, name and scan date change while dragging. The flip control sits in the same place (top-right) with the same style on both faces. Contributors are sample data tagged Sample; the month of the user’s own record shows You with the actual saved date. Cloud changes are simulated, not real multi-user scans or growth observations. (v0.12.1) Paging slides the current card out and the next one in from the other side. The front footer sits at the card’s bottom edge: saved records show SAVED date and TIME; unsaved ones show PREVIEW · Not saved yet. (v0.13) With a single card the paging arrows, counter and side peeks are hidden. (v0.13.1) Paging lists saved records plus a preview card for each field not saved yet, so switching is always possible (replaces the v0.13 single-card hiding); the front cloud is smaller and seen from higher so it shows whole, and can be dragged to rotate without paging; the reverse slider thumb is smaller and avatars use one dark background. (v0.14) Paging is a ring carousel: cards sit on a turning ring, the front card shrinks to the back as the next comes forward, in about 1s; use the arrows, tap a card peeking at the side, or drag horizontally. Replaces the v0.12.1 slide. (v0.15) Back cards shrink to about 60% and dim further; no Preview cards, unsaved plots are filled by three dated sample records (never stored, not labelled in the UI). (v0.18) The page ground is pure black; cards stay light. Opened from Collection, the carousel holds only that month’s records (paging hidden when there is one); opened directly, all records. Only the top back control remains; “← Collection” is removed and back returns to that month in Collection. (v0.21) Fix: side cards lacked the plot-name line, so the title jumped down once the switch settled; side cards now carry it. (v0.25) The carousel is retuned after the reference (Bencho Carousel, sink 65 / settle 40): no arrows, dots at the bottom; about 140px of drag turns one card, release carries a little momentum and eases out over about 0.7s to the nearest card; back cards shrink to half size and ride up; hovering the front card dips the group toward the pointer (up to about 8.5°, off under reduced motion and on touch). Opened from Collection the card count equals that month’s records (1 to 3). (v0.25.1) The hover dip is removed (user decision 2026-12-13). Both faces are pre-rendered at the same resolution. Drag either field to orbit, and swipe the margins to change cards. New records start with bare soil. January–December calendar. Start at the card date and snap to each monthly scan on release. Preserve plants, leaves and particles without wildlife. Use the latest planting for that field and month. All three December plots show illustrative flowers. v0.45 exception for woodland strawberry: low winter foliage and a simulated annual cycle of the same species. Clumps vary in branching, spread and bloom direction with depth occlusion during orbit.
- **cta**: Turn card / seasonal slider / return to collection
- **exception**: Seasonal simulation never changes saved dates or records. Unsaved content is labeled Preview. Hidden faces cannot receive focus; reduced motion switches faces immediately.
- **next**: S11

### S10 / Seasonal preview / R08

- **entry**: Open from archive
- **hierarchy**: January–December calendar. Start at the card date and snap to each monthly scan on release. Preserve plants, leaves and particles without wildlife. Use the latest planting for that field and month. All three December plots show illustrative flowers. v0.45 exception for woodland strawberry: low winter foliage and a simulated annual cycle of the same species.
- **cta**: Drag the timeline or return to front
- **exception**: Seasonal simulation never changes saved dates or records. Unsaved content is labeled Preview. Hidden faces cannot receive focus; reduced motion switches faces immediately.
- **next**: S09

### S11 / My collection / R09

- **entry**: Persistent Collection destination; return after completion
- **hierarchy**: (v0.17, redone after the reference video, replacing earlier versions) Two states. Browse: dark grey ground, one large black disc per month in a row, current month centred and neighbours cut by the screen edges; the month’s field clouds float inside (up to three); a grey wheel at the bottom carries twelve knobs with the current month at the top (slightly larger, ringed) and not joined to the wheel; drag the wheel, tap a knob, swipe or use arrow keys to change month. Open: tap the centred disc (or the current knob again, or Enter); the black disc grows to fill the screen, clouds grow and spread, other knobs fade and the current knob joins the wheel by a thin neck. Then tapping a cloud centres and enlarges it with plant, plot, and sowing date and time; tapping again or Open card opens S09. Empty space or Escape steps back. Every month has a cloud (unstored sample records where none exist); no glow, no tinted ground. (v0.17.1) The neck grows up from the wheel as a nub (wide base, narrow tip) and only cups the knob once it reaches it; the stage keeps 7px each side so it no longer covers the device bezel; title 24px, month 15px, secondary text 10px. (v0.18) The neck snaps on with a spring: the knob is pulled down about 7px, and the neck overshoots slightly before settling. (v0.20) The two footnote lines are removed (the instructions remain in the screen-reader label); the neck base now flares out smoothly, tangent to the wheel, with no sharp corners. (v0.24) The neck spring is softer (stiffness 210 → 95, damping 13 → 10.5), the knob pull is 11px (was 7) and the opening transition is slower; the detail label moves up 40px with its second line kept to one line, clear of the month knob. Every month shows 4 records: the user’s own plus illustrative samples from other plots (samples are not stored); opened from Collection, the S09 carousel holds those 4. (v0.25) Months hold 1 to 3 records and differ ([1,2,3,1,3,2,3,1,2,3,1,3]; the user’s own first, samples from other plots fill the rest, no plot twice in a month); never 4. Fixed the dial not re-centring: a pointer move right after release used to reset the target to the dragged position; release now locks and snaps to the nearest month, as do a move with no button held and a lost pointer capture; horizontal trackpad scrolling also turns the dial and snaps when it stops. Month dial and cards share the same ground. Personal records start at sowing. Samples start in January. Use the latest planting for that field and month. All three December plots show illustrative flowers. v0.45 exception for woodland strawberry: low winter foliage and a simulated annual cycle of the same species.
- **cta**: Turn the dial, open a month, open a field, open its card
- **exception**: Empty state links to events; retain archives after plot changes; never erase them for missed maintenance
- **next**: S09

### O01 / Fields overview / R12

- **entry**: An administrator opens the operator workspace
- **hierarchy**: One dot per person. Pale green patches follow local density and orientation, narrowing around isolated dots. Hover or slide for a local green gradient that fades on exit. Zoom in for the nearest location’s count, plant and date. Footprints illustrate distribution. Coverage counts distinct 5 m cells. Select bars to change month.
- **cta**: Select a field, change month or see inventory
- **exception**: Illustrative schedule, locations and counts. No hardware or shared data connection.
- **next**: O02

### O02 / Seed machine stock / R13

- **entry**: Switched from Fields overview
- **hierarchy**: One theme and one assigned field per month. Hexagons show stock alongside loaded, collected and remaining packs. Low stock starts at 25% remaining. The top-right month picker shares the reporting month with O01.
- **cta**: Switch to Fields
- **exception**: Illustrative schedule, locations and counts. No hardware or shared data connection.
- **next**: O01

