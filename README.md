# Seeds · Berkeley

Interactive studio prototype · 手机交互原型与桌面评审工作区

[演示 / Presentation](https://seeds-berkeley.vercel.app/presentation) · [手机体验 / Mobile](https://seeds-berkeley.vercel.app/) · [桌面评审 / Review](https://seeds-berkeley.vercel.app/review) · [运营地图 / Operator](https://seeds-berkeley.vercel.app/#O01) · [下载源码 / Download ZIP](https://github.com/Mcflurry-13/seeds-berkeley/archive/refs/heads/main.zip)

## 中文

解压后保留整个文件夹。双击 `project/presentation.html` 打开英文演示版。点击左侧步骤或直接操作手机样机。双击 `project/index.html` 进入桌面评审，可以切换 13 个页面、查看页面规则和 PRD。双击 `project/mobile.html` 打开无评审栏的体验版。手机使用已部署的 HTTPS 首页。运营地图入口为 `/#O01`，桌面评审入口为 `/review`。

修改 `project/src/` 下的源码或 project 中的规则与文案，运行以下命令重建并预览。无需安装 npm 依赖。请把源码与重新生成的页面一起提交。

```sh
python3 publish.py
python3 -m http.server 8000 --directory dist
```

打开 [手机体验](http://localhost:8000/) 或 [评审页](http://localhost:8000/review.html)。相机需要 HTTPS 或 localhost 以及用户授权。收藏保存在当前浏览器。设备出种、导航、社区记录、点云深度和季节生长均为演示，不能作为实测记录或种植建议。

## English

Extract the entire ZIP. Open `project/presentation.html` for the English presentation. Select a step on the left or interact directly with the phone. Open `project/index.html` to review all 13 screens, rules and PRD, or `project/mobile.html` for the standalone experience. On a phone use the deployed HTTPS site. Use `/#O01` for the operator map and `/review` for desktop review on Vercel.

Edit `project/src/` or the copy and specifications in project. Run the commands above to rebuild all three pages and serve the static site. No npm dependencies are needed. Commit the regenerated pages alongside source changes.

Open the [phone demo](http://localhost:8000/) or [review](http://localhost:8000/review.html). Camera access requires consent and HTTPS or localhost. Collections stay in the current browser. Dispensing, directions, community visits, depth and seasonal growth are illustrative. Do not treat them as measurements or planting guidance.

## Credits · 来源

[Maps](project/MAP_SOURCES.md) · [Seasons](project/SEASON_SOURCES.md) · [Runtime and model notices](project/assets/photo-depth) · [Font](project/assets/fonts)

Third-party assets remain subject to their original terms. Check rights before reuse. 第三方素材遵循原有条款，另行使用前请核对授权。

## 主屏幕 / Home Screen

用 Safari 打开手机体验或演示页，分享 → 添加到主屏幕 → 如有「作为网页 App 打开」选项请开启 → 添加。从新图标启动，需要联网。

Open the mobile or presentation link in Safari. Choose Share → Add to Home Screen, enable Open as Web App if offered, then tap Add. Launch from the new icon with an internet connection.
