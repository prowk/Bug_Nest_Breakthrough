# 霓虹忍者：影潮

一个面向移动端竖屏的离线 HTML5 Canvas 动作生存小游戏。

当前版本已经从早期 Demo 迭代到 `2.0/2.5/3.0` 综合版本，具备以下能力：

- 单文件主入口 `index.html`
- 纯离线运行
- 无网络请求、无外部 CDN
- 双模式：无尽 / 闯关
- 波次系统、精英机制、升级三选一
- 局内任务、成就、每日种子
- 3.0 主界面与 HUD 优化
- 纯 Canvas 视觉表现 + Web Audio 合成音效

本 README 的目标不是替代详细策划文档，而是帮助协作开发成员在最短时间内理解：

- 项目怎么运行
- 代码大致怎么组织
- 核心玩法系统在哪
- 修改某一类功能时应该先看哪里
- 当前协作开发有哪些注意事项

---

## 1. 项目定位

《霓虹忍者：影潮》是一款短局、强反馈、可重复游玩的竖屏动作生存游戏。

玩家在单屏战场中面对不断升级的影潮敌人，通过：

- 移动
- 斩击
- 闪避
- 飞镖
- 居合

在波次推进中生存、构筑、清场并刷新战报。

项目设计目标：

- 上手快
- 单局节奏紧凑
- 重开成本低
- 适合截图传播
- 纯离线可交付

---

## 2. 运行与调试

### 2.1 直接运行

这是一个前端单文件项目，不依赖构建工具。

直接打开：

```text
project_1/index.html
```

即可运行。

### 2.2 推荐调试方式

- 浏览器直接打开 `index.html`
- 使用桌面浏览器 DevTools 观察控制台错误
- 移动端或浏览器设备模拟模式下验证竖屏布局

### 2.3 验收脚本

项目自带静态检查脚本：

```bash
node _check.js
```

它主要验证：

- 入口文件存在
- 无 `fetch` / `XMLHttpRequest` / `WebSocket`
- 无外链脚本或外链样式
- 无 `http://` / `https://`
- 核心关键字和主系统入口仍在
- `index.html` 未超过 8MB

---

## 3. 当前目录结构

```text
project_1/
  index.html
  README.md
  _check.js
  start-hero.svg
  AGENT.md
  .trae/
    documents/
      霓虹忍者-产品需求文档.md
      霓虹忍者-技术方案.md
      霓虹忍者-测试与打包清单.md
```

### 目录说明

- `index.html`
  - 唯一运行入口
  - 包含 HTML、CSS、JavaScript 全部实现
- `_check.js`
  - 提交前静态验收脚本
- `start-hero.svg`
  - 3.0 主界面视觉图
- `.trae/documents/*.md`
  - 产品、技术、测试文档

---

## 4. 技术约束

这个项目的很多实现方式都受约束影响，协作开发前必须先理解。

### 硬约束

- 根目录入口必须是 `index.html`
- 必须纯离线运行
- 不允许网络请求
- 不允许外部 CDN / 外部脚本 / 外部样式
- 包体必须小于 `8MB`
- 当前主实现路线是：
  - `Canvas` 原生绘制
  - `Web Audio` 合成音效
  - `localStorage` 本地存档

### 对开发方式的影响

- 不要引入前端框架
- 不要新增复杂构建流程
- 修改内容优先在现有单文件架构内完成
- 新增功能时要注意 `_check.js` 是否需要同步

---

## 5. 游戏主循环架构

项目采用典型的轻量游戏循环：

```text
初始化
  -> resetGame()
  -> setScene()
  -> requestAnimationFrame(loop)

loop(now)
  -> update(delta)
  -> render()
```

### 核心入口函数

- `resetGame()`
  - 重置整局状态
  - 重建玩家、波次、任务、事件、构筑与 HUD
- `setScene(scene)`
  - 切换开始页 / 战斗 / 升级 / 暂停 / 结算等场景
- `startGame()`
  - 从开始页进入战斗
- `update(delta)`
  - 更新战斗逻辑、输入、敌人、投射物、任务与状态
- `render()`
  - 渲染背景、机关、敌人、玩家、特效与屏幕演出
- `finishGame(reason)`
  - 生成结算信息、记录最佳成绩、解锁成就

---

## 6. 场景系统

项目当前主要场景：

- `start`
  - 主界面
  - 模式选择
  - 问号教程面板
- `playing`
  - 正常战斗
- `upgrade`
  - 升级三选一
- `settings`
  - 暂停界面
- `gameover`
  - 结算战报

### 切换规则

主要由 `setScene(scene)` 控制 DOM 层显示隐藏：

- 开始页：显示 `startOverlay`
- 结算页：显示 `gameOverOverlay`
- 升级页：显示 `upgradeOverlay`
- 暂停页：显示 `settingsOverlay`
- 战斗时显示：
  - `hud`
  - `statusStrip`
  - `goalStrip`
  - `controls`

---

## 7. 输入系统

### 移动端

- 左下摇杆：移动
- 右下四个按钮：
  - `斩`
  - `闪`
  - `镖`
  - `居`

### 桌面端

- `WASD` / 方向键：移动
- `J`：斩
- `K`：闪
- `L`：镖
- `I`：居合
- `Esc`：打开/关闭暂停界面

### 输入相关逻辑

重点看这些部分：

- 摇杆事件绑定
- 技能按钮 `pointerdown`
- `window.addEventListener("keydown")`
- `inputVector()`

---

## 8. 核心玩法系统

### 8.1 波次系统

波次是当前版本的核心骨架。

相关函数：

- `buildWaveDefinition()`
  - 根据当前波次、模式生成敌人配比和压力
- `beginWave(showHint)`
  - 开始一波
- `finishWave()`
  - 当前波清完后进入下一波
- `spawnEnemy()`
  - 按波次定义刷敌

波次系统决定：

- 刷怪总量
- 刷怪速度
- 敌人种类开放节奏
- 精英出现时机
- 主题场景切换

### 8.2 双模式

- `endless`
  - 无尽模式
  - 追求高波次与高分
- `stage`
  - 闯关模式
  - 固定 5 波，清空末波过关

### 8.3 敌人系统

目前有 5 类敌人：

- `grunt`：影卒
- `swift`：疾影
- `tank`：重影
- `bomber`：爆影
- `caster`：咒影

相关函数：

- `enemyProfile(type)`
- `spawnEnemy()`
- `spawnEnemyShot(enemy)`
- `drawEnemies()`
- `damageEnemy(enemy, ...)`
- `killEnemy(enemy, ...)`

### 8.4 精英机制

当前精英能力包括：

- 尺寸更大
- 命名显示
- 狂化
- 冲刺
- 召怪
- 咒弹

相关逻辑集中在：

- `spawnEnemy()`
- 敌人更新循环
- `eliteIntelText()`

### 8.5 玩家技能

四个技能分别有独立入口：

- `useSlash()`
- `useDash()`
- `useStar()`
- `useUltimate()`

每个技能都已经接入：

- 冷却
- HUD
- 特效
- 音效
- 部分升级联动

### 8.6 升级构筑

升级三选一的核心入口：

- `openUpgradeOverlay()`
- `applyUpgrade(id)`

当前升级池已经扩展到多分支风格，覆盖：

- 斩击流
- 飞镖流
- 闪避流
- 居合流
- 生存流

升级词条同时绑定：

- `vfxTag`
- `styleBias`

用于驱动：

- 技能视觉差异
- 结算流派命名

### 8.7 任务 / 成就 / 种子

这是提升重复游玩的核心系统。

相关函数：

- `taskPoolFactory()`
- `buildTasks()`
- `updateTaskProgress()`
- `updateObjectiveText()`
- `unlockAchievement(id)`
- `dailySeedCode(mode)`
- `setRunSeed(seedCode)`

本地存储通过 `localStorage` 完成：

- 历史最高分
- 每日最佳
- 成就解锁

---

## 9. HUD 与 UI 系统

### 9.1 战斗 HUD

当前 HUD 主要分为三层：

- 顶部主 HUD
  - 生命状态
  - 分数
  - 击破
  - 波次
  - 连击
- `statusStrip`
  - 导师提示 / 波次提示 / 精英提示
- `goalStrip`
  - 当前任务目标

### 9.2 生命条

3.0 后生命不再只是数字，而是：

- 左上角状态条
- 爱心图案
- 可视化血槽
- `hp/maxHp` 数值

相关函数：

- `renderLifeHearts(hp, maxHp)`
- `updateHud()`

### 9.3 连击表现

当前连击表现已包含：

- HUD 数字放大脉冲
- `CHAIN / HOT / FEVER` 分段状态
- 屏幕横幅提示
- 断连红闪
- 连击奖励跳字

相关函数：

- `updateHud()`
- `setComboBanner()`
- `handleComboMilestone()`
- `rewardCombo()`
- `drawSceneOverlay()`
- `drawScreenText()`

### 9.4 开始页

3.0 主界面结构包括：

- 标题
- 模式选择
- 主视觉图 `start-hero.svg`
- 右上角 `?` 教程按钮
- 最高分 / 每日种子 / 今日最佳 / 成就数

---

## 10. 渲染系统

项目所有可见内容都在 `render()` 链路中绘制。

当前渲染顺序可理解为：

```text
背景
-> 机关
-> 掉落
-> 玩家投射物
-> 敌方投射物
-> 残影
-> 敌人
-> 玩家
-> 场景叠层
-> 居合残痕
-> 刀光
-> 特效
-> 屏幕文字
-> 低血量警告
```

核心函数：

- `drawGrid()`
- `drawHazards()`
- `drawPickups()`
- `drawStars()`
- `drawEnemyShots()`
- `drawAfterimages()`
- `drawEnemies()`
- `drawPlayer()`
- `drawSceneOverlay()`
- `drawUltimateTrail()`
- `drawSlashArcs()`
- `drawEffects()`
- `drawScreenText()`
- `drawLowHpWarning()`

### 当前渲染路线

- 不依赖贴图集
- 不依赖外部图片资源系统
- 主要使用 Canvas 原生绘制
- 主界面单独使用一个本地 SVG 作为视觉封面

---

## 11. 音效系统

当前音效路线为：

- `Web Audio`
- 合成音效
- 无外部音频文件依赖

相关函数：

- `ensureAudio()`
- `playSound(kind)`
- `playSyntheticSound(kind)`

用途：

- 斩击
- 命中
- 闪避
- 飞镖
- 居合
- 受击

同时兼容：

- 不支持音频时静默降级
- 移动端震动 `navigator.vibrate()` 降级可选

---

## 12. 数据结构重点

### `state`

`state` 是项目最重要的运行时数据中心。

典型内容包括：

- 场景状态
- 波次信息
- 分数 / 击杀 / 连击
- 玩家对象
- 敌人 / 子弹 / 掉落 / 特效数组
- 技能冷却
- 升级结果
- 流派统计
- 任务与成就
- 屏幕演出状态

如果要新增玩法功能，通常第一步就是确认：

- 新状态是否应该进入 `state`
- 是短期状态还是整局状态
- 是否要在 `resetGame()` 里重置

### `config`

`config` 保存可调数值。

例如：

- 玩家速度
- 技能冷却
- 居合参数
- 敌人尺寸
- 机关爆炸范围

修改体验时，优先从这里入手，而不是把数字直接散落到各处。

---

## 13. 关键修改入口速查

### 想改开始页

先看：

- `startOverlay` 的 HTML 结构
- 开始页相关 CSS
- `startHelpButton` 交互

### 想改 HUD

先看：

- 顶部 HUD HTML
- `updateHud()`
- 连击相关状态字段

### 想改敌人行为

先看：

- `enemyProfile(type)`
- `spawnEnemy()`
- `update(delta)` 中敌人循环
- `drawEnemies()`

### 想改技能

先看：

- `useSlash()`
- `useDash()`
- `useStar()`
- `useUltimate()`

### 想改升级

先看：

- `upgradePool`
- `applyUpgrade(id)`
- `refreshBuildStats()`

### 想改任务与成就

先看：

- `taskPoolFactory()`
- `buildTasks()`
- `updateTaskProgress()`
- `achievementDefs`
- `unlockAchievement(id)`

### 想改结算页

先看：

- `finishGame(reason)`
- `reportFlavor(reason)`
- 结算页 HTML 结构

---

## 14. 协作开发建议

### 14.1 修改前建议先跑一遍

```bash
node _check.js
```

确认当前分支基础状态正常。

### 14.2 修改时建议遵守的原则

- 尽量保持单文件结构清晰
- 新增状态要同步考虑 `resetGame()`
- 新增 UI 要考虑移动端竖屏空间
- 新增特效要考虑粒子上限
- 新增玩法要检查是否影响：
  - 开始
  - 战斗
  - 升级
  - 结算
  - 重开

### 14.3 推荐协作分工

可以按以下方向并行协作：

- 一人负责玩法 / 数值
- 一人负责 HUD / 开始页 / 结算页 UI
- 一人负责敌人 / 技能视觉表现
- 一人负责文档与提交流程

### 14.4 不建议直接做的事情

- 不要随意拆成多文件框架化，风险高
- 不要引入网络资源
- 不要跳过 `_check.js`
- 不要在没有确认全局影响时修改 `state` 关键字段命名

---

## 15. 提交前检查建议

每次准备提交前至少做这几件事：

1. 打开 `index.html` 手动跑一局
2. 检查开始页、进入战斗、升级、结算、重开
3. 执行：

```bash
node _check.js
```

4. 确认没有引入：
   - 网络请求
   - 外链资源
   - 大体积无用内容

---

## 16. 后续可继续迭代的方向

如果队伍继续推进，可以优先考虑：

- `3.1` 统一升级面板 / 暂停面板视觉体系
- 更强的战斗演出节奏
- 更细的敌人差异化行为
- 更完善的流派结算文案
- 更强的移动端触控反馈
- 更完整的 README / 技术方案同步

---

## 17. 给新协作者的最短上手路径

如果你今天第一次接手这个项目，建议按这个顺序阅读：

1. 先看本 `README.md`
2. 再打开 `index.html`
3. 搜这些函数：
   - `resetGame`
   - `setScene`
   - `update`
   - `render`
   - `updateHud`
   - `useSlash`
   - `useUltimate`
   - `buildWaveDefinition`
   - `applyUpgrade`
   - `finishGame`
4. 跑一遍：

```bash
node _check.js
```

5. 打开浏览器实际玩一局

这样通常 15~30 分钟就能进入可协作状态。

