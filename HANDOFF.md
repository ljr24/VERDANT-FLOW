# VERDANT FLOW · 改动记录与交接文档（HANDOFF）

> **站点理念**：上善若水，让生命葳蕤生长于大地之上  
> **品牌 ID**：`VERDANT FLOW`（开场身份确认 ID：`LJR STUDIO`）  
> **标语**：`Like water, where life flourishes.`  
> **仓库地址**：https://github.com/ljr24/VERDANT-FLOW  
> **联系邮箱**：`2980171487@qq.com`

本文档用于记录本项目从 `rhine-lab-art` 改造为个人作品集 `VERDANT FLOW` 的全部改动，并供后续继续迭代的开发者或 AI 快速接手。

---

## 一、本地运行与构建指南

- **环境要求**：Node.js >= 24（当前实测环境为 `Node.js v26.15.0`、`npm 11.21.3`）。
- **Windows PowerShell 说明**：若系统执行策略禁止 `npm.ps1`，请统一使用 `npm.cmd`。

```powershell
# 1. 安装依赖
npm.cmd ci

# 2. 修改源码后必须重新构建（生成 public/ 产物）
npm.cmd run build

# 3. 启动本地服务（默认 http://localhost:4199/）
npm.cmd run dev
```

> **重要**：不要直接手动修改 `public/` 目录下的构建产物；所有改动均应在 `src/` 或 `scripts/` 中进行，改完执行 `npm.cmd run build` 并强制刷新浏览器（`Ctrl + F5`）。

---

## 二、本次全部改动清单

### 1. Node.js 26 构建兼容性修复
- **[scripts/build-boot.mjs](scripts/build-boot.mjs)**：
  - Node.js 26 的 `stripTypeScriptTypes` 仅支持 `{ mode: 'strip' }`，不支持 `{ mode: 'transform' }`。
  - 构建前自动展开 `src/boot/upstream/` 中两处 TypeScript 构造函数参数属性（`constructor(private ...)`），并切换为 `mode: 'strip'`，解决构建报错。

### 2. 场景精简与交互修复
- **[scripts/build.mjs](scripts/build.mjs)**：
  - **仅保留中间 3 个核心场景**：将 `_this._initFXScroll` 从 6 场景精简为：
    1. `About`（`vh: "1.5"`，首屏悬浮 3D 标志与理念简介）
    2. `Work`（`vh: "10"`，脊柱与粒子作品卡片流）
    3. `TreeScene`（`vh: "2"`，水面与悬浮粒子装置）
    移除了 `Home`、`CleanRoom`、`Footer`。
  - **首屏 3D 标志姿态与鼠标交互优化**：调整 `About` 模块，进入首屏时标志居中正对视角，改为柔和的鼠标悬停 3D 视差倾斜（`Mouse.tilt`）+ 跟手左键拖拽旋转。
  - **禁用未启用 `CleanRoom` 的隐形热区**：隐藏 `_this.layers.hit` 并置空其 `open(url, "_self")` 点击回调，彻底解决在作品页快速滑动时误触跳转 GitHub 的问题。

### 3. 全站品牌、文案与分类改造
- **[src/content.mjs](src/content.mjs)**：
  - 更新 `brand = 'VERDANT FLOW'`、`slogan = 'Like water, where life flourishes.'`、`github = 'https://github.com/ljr24/VERDANT-FLOW'`。
  - 扩展作品数据结构，支持第 5 位独立链接 `projectURL` 和第 6 位演示视频路径 `demoVideo`。
  - 统一 `clientName = 'VERDANT FLOW'`（避免与自动拼接的 `tags` 产生 `/ LIFE / LIFE` 重复）。
  - 作品分类调整为 `Study`（学业）与 `Life`（生活）。
- **[scripts/build.mjs](scripts/build.mjs)**：
  - 首屏 3D 文案改为 `VERDANT / FLOW` 与 `Like water, where life flourishes. / Study / Life`。
  - 作品区左侧筛选栏 `ChatDOM` 改为中文引导 **`想看哪类作品？`**，筛选标签精简为 **`-> 学业 / Study`** 与 **`-> 生活 / Life`**，搜索框提示改为 **`搜索作品或关键词...`**。
  - 右上角 `ABOUT` 弹出的联系页 `ContactUI` 更新为 `VERDANT FLOW`、`WATER / EARTH / GROWTH`，邮箱绑定 `2980171487@qq.com`，仓库链接绑定 `https://github.com/ljr24/VERDANT-FLOW`。
  - 详情页 3D 外链文案改为 `VISIT PROJECT`。

### 4. 开场登录动画改造
- **[src/boot/entry.js](src/boot/entry.js)**：
  - 欢迎页与底部品牌替换为 `VERDANT FLOW`。
  - 加载与入口提示改为中文：`正在唤醒空间 / XX%`、`空间已就绪 / 14 项作品`、`进入作品集 ↗`、`准备场景中`。
- **[src/boot/upstream/brand.ts](src/boot/upstream/brand.ts)** & **[src/boot/boot.css](src/boot/boot.css)**：
  - 左上角排版重构为三行左对齐的「眉标 + 标语主视觉 + 落款」：`VERDANT FLOW` / `LIKE WATER, WHERE LIFE FLOURISHES` / `STUDY & LIFE · PORTFOLIO`（修复了 `boot-lettering.css` 中 `.brand h1` 固定 `height: 48px` 导致的异常大间距）。
- **[src/boot/upstream/boot.ts](src/boot/upstream/boot.ts)** & **[src/boot/upstream/boot-motion.ts](src/boot/upstream/boot-motion.ts)**：
  - 移除旧 `RHINE LAB` / `RHINE LAB.LLC.` / `JOYCE MOORE` 固定 SVG 字形覆盖。
  - 开场认证文字改为 **`ID CONFIRMED : LJR STUDIO`**，打字机序列同步更新为 `VERDANT·FLOW` 与 `POWERED BY VERDANT FLOW`。

### 5. 已接入的真实个人作品（2 / 14）与演示视频播放器
- **#01 `YUEWEI`（阅微书录 · 百本阅读计划）**：
  - 封面图：[src/assets/rhine/01.png](src/assets/rhine/01.png)（1600×900，已裁去滚动条）
  - 分类：`Life`｜主题色：`#c8b496`（绢本暖米色）
  - 链接：`https://bookself-myself-share-d6gkzhkj092770ddb.webapps.tcloudbase.com/#archive`
- **#02 `SOCIAL MEMORY`（爱人如爱花，让关系自然生长）**：
  - 封面图：[src/assets/rhine/02.png](src/assets/rhine/02.png)（1600×900，已裁去滚动条）
  - 分类：`Life`｜主题色：`#9ab08e`（水彩草木灰绿）
  - 链接：`https://pan.baidu.com/s/1uA1CMqgvnqNI2vJ3l9FK7g?pwd=epf8`（百度网盘安装包，提取码 `epf8`）
  - 演示视频：[src/assets/videos/social-memory.mp4](src/assets/videos/social-memory.mp4)（20.56 MB，构建时自动同步至 `public/assets/videos/`，本地服务原生支持 HTTP `206 Partial Content` 分片拖动）
- **详情页右下角操作栏（方案 A）**：
  - 移除了旧的 `查看原图 ↗` 按钮。
  - 在 `CMSData.reshape` 中保留 `demoVideo` 字段并在 `WorkDetailContent` 中按 `p.title === title` 匹配：
    - 有 `demoVideo` 的作品自动显示 **`播放演示视频 ▶`**（点击弹出毛玻璃全屏 `<video controls>` 播放器，支持 `Esc` / 遮罩 / 关闭按钮退出并暂停）。
    - 右侧直达按钮自动区分网盘与网页链接：网盘显示 **`下载安装包 ↗`**，网页显示 **`访问网站 ↗`**。

---

## 三、后续维护与扩展指南

### 1. 如何继续替换第 3–14 个作品
1. 准备 `1600×900`（16:9）的 PNG 封面图，覆盖 `src/assets/rhine/03.png` ~ `14.png`。
2. 如有演示视频（建议 H.264 编码 `.mp4`，单文件控制在 50MB 以内便于 GitHub 托管），放入 `src/assets/videos/<英文名>.mp4`。
3. 编辑 [src/content.mjs](src/content.mjs) 中 `chapters` 数组对应行：
   ```js
   ['PROJECT TITLE', '十六进制色值', 'Study 或 Life', '中文简介内容', '在线网址或网盘链接', '/assets/videos/xxx.mp4（可选）']
   ```
4. 运行 `npm.cmd run build`，刷新页面即可生效。

### 2. 如何替换全站 3D & 2D Logo
- 编辑 [src/rhine-shape.mjs](src/rhine-shape.mjs) 中的 `rhineShapes`（Three.js `Shape` 轮廓数组，用于挤出生成 3D 标志与粒子模型）和 `rhineSVG`（SVG 字符串，用于生成 2D 卡片水印、UI 贴图与站点图标）。
- 如需同步修改开场登录动画里的中心 SVG 轮廓，一并更新 [src/boot/upstream/brand.ts](src/boot/upstream/brand.ts) 中的 `paths` 与 `bootMarkContour`。

### 3. 已知技术限制（接手必看）
- **WebGL 3D 字体仅支持 ASCII**：`public/assets/fonts/NBArchitektStd-*.json` 位图字体仅包含 98 个英文/数字/符号字形。
  - **必须使用英文/数字的位置**：作品标题（`name`）、首屏 3D 大字（`About`）、顶部导航（`ARCHIVE / ABOUT`）、`ContactUI` 3D 文字。
  - **原生支持中文的位置**：作品详情页简介（`description`，走 `ChatDOM`）、左侧筛选栏与搜索框（`ChatDOM`）、右下角按钮与视频弹窗、开场页状态与按钮。
- **尚未替换的内容**：第 3–14 号作品目前仍为占位条目与原图；如需减少展示数量，可在 `src/content.mjs` 中精简 `chapters` 并将 `scripts/build.mjs` / `src/boot/entry.js` 中的总数 `14` 同步修改。
