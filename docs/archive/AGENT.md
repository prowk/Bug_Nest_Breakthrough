# 《霓虹忍者：影潮》Agent 工作规范

本文档只约束 `project_1` 目录。后续 AI Agent 或开发者修改本项目时，应优先遵守这里的工作边界、实现约束和验收流程。

## 1. 项目定位

- `project_1/index.html` 是《霓虹忍者：影潮》的唯一游戏入口。
- 项目形态是移动端竖屏 HTML5 Canvas 轻量小游戏。
- 交付目标是纯离线、无网络请求、无外部资源、zip 包体小于 8MB。
- 当前 Demo 已包含开始页、游戏页、结算页、虚拟摇杆、四个技能按钮、敌人追踪、分数、生命、倒计时、最高分和错误兜底。
- 当前技能为：
  - `斩`：近身扇形斩击。
  - `闪`：短距离冲刺与短暂无敌。
  - `镖`：三枚远程手里剑。
  - `居`：击败敌人充能后释放居合突进。

## 2. 文件职责

- `index.html`：游戏源码，包含 HTML、CSS、JavaScript 和 Canvas 绘制逻辑。
- `_check.js`：静态验收脚本，用于检查入口文件、禁止项、关键功能字符串和包体大小。
- `.trae/documents/`：参赛和协作文档目录，不参与游戏运行。
- `*.zip`：打包产物，不作为源码依赖，不应在代码中引用。

不要修改 `像素果冻接接乐`、`最后一颗子弹`、`project_2` 或其他目录，除非用户明确要求。

## 3. 修改原则

- 优先小改动，避免重写整个 `index.html`。
- 保持单文件交付，不拆分 JS、CSS、图片、字体或音频资源。
- 新增数值应放入 `config`，新增运行态数据应放入 `state`。
- 新增玩法应接入现有 `update(delta)` 和 `render()` 循环。
- 新增技能或特效应有清晰的视觉反馈、命中反馈和冷却/能量状态。
- 移动端体验优先，桌面键盘只作为调试补充。
- 代码注释只写非显而易见的设计意图，避免解释性废话。

## 4. 禁止事项

- 禁止使用 `fetch`、`XMLHttpRequest`、`WebSocket`、`axios` 等网络能力。
- 禁止加载 CDN、外部脚本、外部 CSS、外部字体、远程图片或远程音频。
- 禁止添加外部跳转、外链按钮或 `window.location`。
- 禁止引入第三方库，除非用户明确改变技术路线。
- 禁止把密钥、token、账号、私有链接或 `.env` 内容写进代码或文档。
- 禁止让页面出现横向滚动条。

## 5. 常用命令

最快静态验收：

```powershell
node project_1\_check.js
```

禁止项扫描：

```powershell
Select-String -Path 'project_1\index.html' -Pattern 'fetch\(|XMLHttpRequest|WebSocket|axios|http://|https://|<script\s+src=|<link\s+[^>]*href=|window\.location|<a\s' -CaseSensitive:$false
```

生成提交 zip：

```powershell
Compress-Archive -Path 'project_1\index.html' -DestinationPath 'project_1\neon-ninja-submit.zip' -Force
Get-Item 'project_1\neon-ninja-submit.zip' | Select-Object FullName,Length
```

zip 体积必须小于 `8388608` 字节。

## 6. 修改后的验收流程

1. 运行 `node project_1\_check.js`，确认输出 `PASS: neon ninja demo checks passed`。
2. 运行禁止项扫描，确认无输出。
3. 本地打开 `project_1/index.html` 手动试玩。
4. 验证开始、游玩、释放技能、居合大招、受击、结算、重开、最高分保存。
5. 如要提交互动空间，重新打包并检查 zip 体积。

## 7. 文档边界

- 产品需求写入 `.trae/documents/霓虹忍者-产品需求文档.md`。
- 技术设计写入 `.trae/documents/霓虹忍者-技术方案.md`。
- 验收、打包和上传注意事项写入 `.trae/documents/霓虹忍者-测试与打包清单.md`。
- 本文件只写 Agent 工作规范，不重复完整 PRD 或技术方案。
