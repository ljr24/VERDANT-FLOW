# VERDANT FLOW — Like water, where life flourishes.

> 上善若水，让生命葳蕤生长于大地之上。

基于 WebGL 实时三维场景与粒子交互构建的个人作品集网站，收录个人**学业（Study）**与**生活（Life）**项目。

- **项目仓库**：https://github.com/ljr24/VERDANT-FLOW
- **改动记录与交接文档**：[HANDOFF.md](HANDOFF.md)
- **联系邮箱**：`2980171487@qq.com`

## 场景结构

站点保留了三个核心 WebGL 交互场景，通过离屏双场景 FBO 与法线折射着色器实现平滑滚动切换：
1. **首屏宣言（About）**：悬浮三维标志（支持鼠标视差倾斜与拖拽旋转）与理念简介。
2. **作品档案（Work）**：围绕三维脊柱展开的粒子作品卡片流，支持按「学业 / Study」与「生活 / Life」筛选及关键词检索；详情页支持直达在线网站、网盘下载与内嵌高清演示视频弹窗播放。
3. **尾声装置（TreeScene）**：水面光影与悬浮粒子聚合装置。

## 本地运行

需要 Node.js 24 或更新版本（Windows PowerShell 若受执行策略限制请使用 `npm.cmd`）：

```sh
npm ci
npm run build
npm run dev
```

启动后访问 http://localhost:4199/ 。修改 `src/` 或 `scripts/` 后重新运行 `npm run build` 并刷新浏览器即可生效。

## 已收录作品

| 编号 | 作品 | 分类 | 说明 |
| :---: | :--- | :---: | :--- |
| 01 | **YUEWEI（阅微书录）** | Life | 百本阅读计划在线书录网页 |
| 02 | **SOCIAL MEMORY** | Life | 纯本地 AI 个人关系记忆与水彩三维立体花册（含演示视频与安装包下载） |
| 03–14 | *待补充* | Study / Life | 占位条目，见 [HANDOFF.md](HANDOFF.md) 扩展说明 |

## 致谢与许可说明

本项目在 [rhine-lab-art](https://github.com/reverieach/rhine-lab-art) 的工程基础上进行个人化改造；底层三维场景与动效源自 [open-active-theory](https://github.com/Snychng/open-active-theory)，开场动画框架改编自 [RhineLabUI](https://github.com/LBEILC/RhineLabUI)（MIT）。第三方运行时与素材许可详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
