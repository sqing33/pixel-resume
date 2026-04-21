# Pixel Resume — 像素风 RPG 角色面板简历生成器

## 1. 项目概述

将传统简历信息映射为 RPG 角色面板，用户通过分步表单填写简历内容，系统生成一张像素风格的 RPG 角色面板页面，可通过链接分享或导出为图片。

**技术栈：** Next.js 15 (App Router) + Tailwind CSS 4 + TypeScript

---

## 2. RPG ↔ 简历内容映射

这是整个产品的核心设计——把现实世界的简历字段转化为 RPG 游戏语言。

### 2.1 角色基本信息

| RPG 元素              | 简历字段            | 说明                                   |
| --------------------- | ------------------- | -------------------------------------- |
| **角色名 (Name)**     | 姓名                | 像素字体显示，带闪烁光标效果           |
| **称号 (Title)**      | 当前职位 / 求职意向 | 如「★ 全栈炼金术士 ★」「暗影前端刺客」 |
| **职业 (Class)**      | 职业方向            | 详见 2.2 职业系统                      |
| **等级 (Level)**      | 工作年限            | Lv.1 = 应届，每年 +1 级，上限 Lv.99    |
| **像素头像 (Avatar)** | 照片 / 自选像素头像 | 提供预设像素角色 + 自定义选项          |
| **阵营 (Alignment)**  | 工作风格偏好        | 详见 2.3 阵营系统                      |
| **HP (生命值)**       | 抗压能力 / 稳定性   | 用户自评 1-5 星，映射为 HP 条          |
| **MP (魔力值)**       | 创造力 / 创新能力   | 用户自评 1-5 星，映射为 MP 条          |
| **EXP 经验条**        | 当前职业经验进度    | 根据年限自动计算，展示升级进度         |

### 2.2 职业系统 (Class System)

用户选择一个主职业，可选一个副职业，每个职业有对应的像素图标。

| 职业                          | 对应领域          | 像素图标     | 典型技能加成 |
| ----------------------------- | ----------------- | ------------ | ------------ |
| ⚔️ **战士 (Warrior)**         | 后端开发          | 剑与盾       | STR+, CON+   |
| 🧙 **法师 (Mage)**            | 前端开发          | 法杖与魔法书 | INT+, DEX+   |
| 🏹 **游侠 (Ranger)**          | 全栈开发          | 弓箭         | 平衡型       |
| 🗡️ **刺客 (Assassin)**        | 安全工程师        | 双刃匕首     | DEX+, INT+   |
| 🔧 **工匠 (Artificer)**       | DevOps / 基础设施 | 锤与齿轮     | CON+, WIS+   |
| 📖 **贤者 (Sage)**            | 数据科学 / AI     | 水晶球与卷轴 | INT+, WIS+   |
| 🎨 **吟游诗人 (Bard)**        | UI/UX 设计        | 竖琴         | CHA+, DEX+   |
| 🛡️ **圣骑士 (Paladin)**       | 技术经理 / TL     | 圣剑与旗帜   | CHA+, STR+   |
| 🌿 **德鲁伊 (Druid)**         | 产品经理          | 自然之杖     | WIS+, CHA+   |
| ⚗️ **炼金术士 (Alchemist)**   | 测试 / QA         | 药瓶与烧杯   | WIS+, CON+   |
| 🏴 **死灵法师 (Necromancer)** | 遗留系统维护      | 骷髅法杖     | CON+, INT+   |
| 📜 **抄写员 (Scribe)**        | 技术写作 / 文档   | 羽毛笔       | WIS+, CHA+   |

### 2.3 阵营系统 (Alignment)

借用 D&D 九宫格阵营，映射工作风格：

| 阵营     | 工作风格          | 描述                       |
| -------- | ----------------- | -------------------------- |
| 守序善良 | 流程驱动·团队优先 | 严格遵守规范，乐于帮助同事 |
| 中立善良 | 灵活务实·团队优先 | 结果导向但关心团队         |
| 混乱善良 | 自由创新·团队优先 | 打破常规，但最终服务团队   |
| 守序中立 | 流程驱动·专业至上 | 严格按流程办事，专注专业   |
| 绝对中立 | 平衡务实          | 视情况灵活应对             |
| 混乱中立 | 自由探索·独立思考 | 追求技术自由和探索         |
| 守序邪恶 | 流程驱动·效率至上 | 用规则优化一切，冷酷高效   |
| 中立邪恶 | 结果导向·效率至上 | 不择手段追求结果           |
| 混乱邪恶 | 颠覆重构·效率至上 | 推翻一切重来，极致效率     |

> 页面展示时只显示阵营名，悬浮时弹出描述气泡。"邪恶"阵营可重命名为更友好的标签（如「效率至上」「极致理性」）避免负面观感。

### 2.4 属性系统 (Stats)

六大核心属性，用户自评 1-20 点，以雷达图 + 数值展示：

| 属性                    | 缩写 | 对应能力          | 评估维度                     |
| ----------------------- | ---- | ----------------- | ---------------------------- |
| **力量 (Strength)**     | STR  | 执行力·项目推动   | 独立承担项目、推动落地的能力 |
| **智力 (Intelligence)** | INT  | 技术深度·学习能力 | 技术理解深度、新技术上手速度 |
| **敏捷 (Dexterity)**    | DEX  | 效率·适应变化     | 开发速度、应对需求变更       |
| **体质 (Constitution)** | CON  | 抗压·稳定输出     | 高压下持续输出的能力         |
| **智慧 (Wisdom)**       | WIS  | 经验·决策判断     | 技术选型、架构决策能力       |
| **魅力 (Charisma)**     | CHA  | 沟通·领导力       | 跨团队协作、技术布道能力     |

> 属性总点数可根据等级 (Level) 自动分配基础池，如 `基础点数 = 40 + Level * 2`，用户在池内自由分配，强制做取舍。

### 2.5 技能树 (Skill Tree)

将技术栈按领域分组，展示为可视化技能树：

| 技能分支       | 包含技能举例                    | 展示方式                   |
| -------------- | ------------------------------- | -------------------------- |
| **编程语言**   | TypeScript, Python, Go, Rust... | 每个技能有等级 ★☆☆ ~ ★★★★★ |
| **前端魔法**   | React, Vue, CSS, Next.js...     | 树状分支图                 |
| **后端战技**   | Node.js, Spring, Django...      | 解锁/未解锁状态            |
| **数据咒术**   | SQL, Redis, MongoDB...          | 连线表示依赖关系           |
| **云端召唤**   | AWS, Docker, K8s...             |                            |
| **工具精通**   | Git, CI/CD, Linux...            |                            |
| **软技能光环** | 团队管理, 敏捷, 技术写作...     | 被动技能样式               |

> 技能等级：1 = 了解，2 = 熟悉，3 = 熟练，4 = 精通，5 = 大师  
> 展示时用像素风进度条或星星

### 2.6 装备栏 (Equipment Slots)

常用工具/软件 → 装备槽位：

| 装备槽                    | 对应内容            | 像素图标风格 |
| ------------------------- | ------------------- | ------------ |
| 🗡️ **主武器 (Main Hand)** | 主力编程语言 / 框架 | 武器图标     |
| 🛡️ **副手 (Off Hand)**    | 主力 IDE / 编辑器   | 盾牌/法器    |
| 👑 **头盔 (Head)**        | 操作系统            | 头盔图标     |
| 👕 **护甲 (Chest)**       | 版本管理工具        | 铠甲图标     |
| 🥾 **靴子 (Boots)**       | 部署 / CI-CD 工具   | 靴子图标     |
| 💍 **饰品 1 (Ring)**      | 最喜欢的效率工具    | 戒指图标     |
| 📿 **饰品 2 (Amulet)**    | 设计 / 协作工具     | 项链图标     |

> 鼠标悬浮装备时，弹出「装备详情」卡片，显示工具版本、使用年限等信息。  
> 装备可标记品质：白色(普通) → 绿色(优秀) → 蓝色(精良) → 紫色(史诗) → 橙色(传说)，对应熟练程度。

### 2.7 任务日志 (Quest Log)

工作经历 → 已完成任务 / 进行中任务：

```
╔══════════════════════════════════════╗
║  📜 任务日志                         ║
╠══════════════════════════════════════╣
║                                      ║
║  [已完成] ⭐⭐⭐ 主线任务            ║
║  「构建高可用交易系统」               ║
║  委托方：某金融科技公司               ║
║  时间：2022.03 - 2024.06             ║
║  ────────────────────                ║
║  · 设计并实现了日均百万级交易引擎     ║
║  · 系统可用性从 99.9% 提升至 99.99%  ║
║  · 领导 5 人小队完成核心模块重构      ║
║  奖励：EXP +800  Gold +50000         ║
║                                      ║
║  [已完成] ⭐⭐ 支线任务              ║
║  「前端组件库炼成」                   ║
║  委托方：某互联网公司                 ║
║  时间：2020.07 - 2022.02             ║
║  ────────────────────                ║
║  · 从零搭建 React 组件库 (50+ 组件)  ║
║  · 覆盖率 95%，周下载量 2000+        ║
║  奖励：EXP +500  Gold +30000         ║
║                                      ║
╚══════════════════════════════════════╝
```

- **主线任务** = 核心工作经历 (全职)
- **支线任务** = 重要项目 / 副业
- **日常任务** = 日常职责
- **团队副本** = 团队协作大项目
- 每个任务有 ⭐ 难度评级 (1-5 星)
- 「奖励」展示量化成果

### 2.8 成就系统 (Achievements)

证书、奖项、里程碑 → 解锁的成就徽章：

| 成就类型        | 对应内容                  | 像素徽章样式 |
| --------------- | ------------------------- | ------------ |
| 🏆 **传说成就** | 重大奖项 / 专利           | 金色发光徽章 |
| 🥇 **史诗成就** | 行业认证 (AWS SA, CKA...) | 紫色徽章     |
| 🎖️ **稀有成就** | 竞赛获奖 / 开源贡献       | 蓝色徽章     |
| 📛 **普通成就** | 培训证书 / 内部认可       | 绿色徽章     |
| 🔒 **未解锁**   | 留空展示进度              | 灰色锁定徽章 |

### 2.9 公会信息 (Guild)

教育背景 + 社区参与：

| RPG 元素                     | 简历字段                                                      |
| ---------------------------- | ------------------------------------------------------------- |
| **训练营 (Training Ground)** | 毕业院校 + 专业                                               |
| **公会 (Guild)**             | 当前 / 过往公司                                               |
| **公会等级**                 | 公司规模（小型冒险团 / 中型佣兵团 / 大型骑士团 / 传说级公会） |
| **冒险者协会**               | 技术社区 / 开源组织                                           |

### 2.10 背包/物品栏 (Inventory)

作品集、链接、附件：

| 物品        | 对应内容                | 说明     |
| ----------- | ----------------------- | -------- |
| 📜 **卷轴** | 博客 / 技术文章链接     | 点击跳转 |
| 🗺️ **地图** | GitHub / Portfolio 链接 | 点击跳转 |
| 💎 **宝石** | 代表作项目              | 附简述   |
| 📮 **信件** | 联系方式 (邮箱/电话)    |          |
| 🐦 **信鸽** | 社交媒体链接            |          |

### 2.11 NPC 对话框 (自我评价)

用 RPG NPC 对话框风格展示自我评价：

```
┌─────────────────────────────────────┐
│  👤 勇者自述                        │
│─────────────────────────────────────│
│                                     │
│  「吾乃来自混沌之地的全栈法师，     │
│    精通 TypeScript 黑魔法与          │
│    React 幻术，誓要用代码            │
│    改变这个世界的 Bug...」           │
│                                     │
│              ▼ [继续]               │
└─────────────────────────────────────┘
```

> 支持多段对话，点击「继续」切换下一段。

---

## 3. 页面与路由设计

```
/                       → 首页 (产品介绍 + CTA)
/create                 → 简历编辑器 (分步表单)
/create?step=basic      → 第 1 步：基本信息
/create?step=class      → 第 2 步：职业与阵营
/create?step=stats      → 第 3 步：属性分配
/create?step=skills     → 第 4 步：技能树
/create?step=equipment  → 第 5 步：装备栏
/create?step=quests     → 第 6 步：任务日志 (工作经历)
/create?step=achievements → 第 7 步：成就系统
/create?step=guild      → 第 8 步：公会信息 (教育/公司)
/create?step=inventory  → 第 9 步：背包物品 (链接/作品)
/create?step=bio        → 第 10 步：NPC 自述
/create?step=preview    → 预览与微调
/r/[id]                 → 简历展示页 (分享链接)
```

---

## 4. 分步表单设计

### 4.1 表单流程

整体采用 RPG 「角色创建」的交互隐喻：

1. **开场动画**：像素风「创建新角色」过场
2. **逐步填写**：每步一个面板，带进度条 (像 EXP 条)
3. **步骤间转场**：像素风过渡动画
4. **完成**：「角色创建完毕！」庆祝动画

### 4.2 各步骤表单字段

#### Step 1: 基本信息 (Basic Info)

- 角色名 (姓名): `string`, 必填
- 称号 (职位/意向): `string`, 必填
- 头像: 从预设像素头像中选择 / 上传自定义
- 联系方式: 邮箱 `string`, 电话 `string` (可选)
- 所在地: `string` (可选)

#### Step 2: 职业与阵营 (Class & Alignment)

- 主职业: 从职业列表单选, 必填
- 副职业: 可选
- 阵营: 九宫格点选
- 等级 (工作年限): `number`, 0-99

#### Step 3: 属性分配 (Stats)

- 六维属性滑块, 总点数由等级决定
- 实时雷达图预览
- HP/MP 自评 (1-5 星)

#### Step 4: 技能树 (Skills)

- 分类添加技能
- 每个技能设置等级 (1-5)
- 支持自定义技能名
- 从常见技能库快速选择

#### Step 5: 装备栏 (Equipment)

- 7 个装备槽，每个填写工具名称
- 选择装备品质 (颜色等级)
- 可选：使用年限

#### Step 6: 任务日志 (Quest Log / Work Experience)

- 动态添加多条任务
- 每条任务：
  - 任务类型: 主线/支线/团队副本
  - 任务名称 (项目名): `string`
  - 委托方 (公司名): `string`
  - 时间范围: `date range`
  - 难度评级: 1-5 ⭐
  - 任务描述 (职责): `string[]`, 支持多条
  - 任务奖励 (成果量化): `string`

#### Step 7: 成就系统 (Achievements)

- 动态添加成就
- 每条成就:
  - 成就名称: `string`
  - 成就等级: 传说/史诗/稀有/普通
  - 获得时间: `date`
  - 描述: `string` (可选)

#### Step 8: 公会信息 (Guild / Education)

- 训练营 (教育经历): 可添加多条
  - 学校名: `string`
  - 专业: `string`
  - 时间: `date range`
  - 等级: 学士/硕士/博士 → 初级/中级/高级训练营
- 公会 (当前公司): `string` (可选)
- 冒险者协会 (社区): `string[]` (可选)

#### Step 9: 背包物品 (Inventory / Links)

- 动态添加物品
- 每个物品:
  - 类型: 卷轴(博客)/地图(GitHub)/宝石(项目)/信件(联系)/信鸽(社交)
  - 名称: `string`
  - 链接: `url`
  - 描述: `string` (可选)

#### Step 10: NPC 自述 (Bio)

- 多段文本输入
- 支持 RPG 风格化选项 (自动将普通文本转为冒险者口吻)
- 预览对话框效果

---

## 5. 角色面板 (展示页) 设计

### 5.1 整体布局

模仿经典 RPG 角色面板，固定在一屏或纵向滚动：

```
╔══════════════════════════════════════════════════════════╗
║  ┌─────────┐  角色名          Lv.8                      ║
║  │  像素   │  ★ 全栈炼金术士 ★                          ║
║  │  头像   │  职业: 游侠 / 法师                         ║
║  │         │  阵营: 混乱善良                             ║
║  └─────────┘  HP ████████░░  230/300                     ║
║               MP ██████░░░░  180/300                     ║
║               EXP ████████████░░░░  Lv.9 还需 200 EXP   ║
║──────────────────────────────────────────────────────────║
║                                                          ║
║  ┌─ 属性 ──────────┐  ┌─ 装备栏 ──────────────────────┐ ║
║  │   STR  12       │  │  🗡️ TypeScript    [史诗]       │ ║
║  │   INT  18  雷达  │  │  🛡️ VS Code       [精良]      │ ║
║  │   DEX  15  图    │  │  👑 macOS         [精良]       │ ║
║  │   CON  10       │  │  👕 Git            [史诗]       │ ║
║  │   WIS  14       │  │  🥾 GitHub Actions [优秀]       │ ║
║  │   CHA  11       │  │  💍 Figma          [优秀]       │ ║
║  └─────────────────┘  │  📿 Notion         [普通]       │ ║
║                       └────────────────────────────────┘ ║
║──────────────────────────────────────────────────────────║
║                                                          ║
║  ┌─ 技能树 ─────────────────────────────────────────────┐║
║  │  编程语言  TS ★★★★★  Python ★★★★☆  Go ★★★☆☆       │║
║  │  前端魔法  React ★★★★★  Next.js ★★★★☆  Vue ★★★☆☆  │║
║  │  后端战技  Node ★★★★☆  PostgreSQL ★★★★☆            │║
║  │  云端召唤  Docker ★★★★☆  AWS ★★★☆☆  K8s ★★★☆☆     │║
║  └──────────────────────────────────────────────────────┘║
║──────────────────────────────────────────────────────────║
║                                                          ║
║  ┌─ 📜 任务日志 ────────────────────────────────────────┐║
║  │  [已完成] ⭐⭐⭐ 主线「构建高可用交易系统」          │║
║  │  某金融科技 · 2022.03-2024.06                        │║
║  │  · 设计并实现日均百万级交易引擎                      │║
║  │  · 系统可用性 99.9% → 99.99%                        │║
║  │  奖励: EXP+800                                      │║
║  │  ─────────────────────────────                      │║
║  │  [已完成] ⭐⭐ 支线「前端组件库炼成」                │║
║  │  ...                                                 │║
║  └──────────────────────────────────────────────────────┘║
║──────────────────────────────────────────────────────────║
║                                                          ║
║  ┌─ 🏆 成就 ──┐  ┌─ 🏛️ 公会 ──────────────────────────┐║
║  │ [金] AWS SA │  │  训练营: XX大学·计算机 (2016-2020)  │║
║  │ [紫] CKA   │  │  公会: 某科技集团 (大型骑士团)      │║
║  │ [蓝] 黑客松│  │  协会: React 中文社区               │║
║  └────────────┘  └─────────────────────────────────────┘║
║──────────────────────────────────────────────────────────║
║                                                          ║
║  ┌─ 背包 ──────────────────────────────────────────────┐ ║
║  │ 📜 技术博客  🗺️ GitHub  💎 开源项目  📮 联系邮箱   │ ║
║  └─────────────────────────────────────────────────────┘ ║
║──────────────────────────────────────────────────────────║
║  ┌─ 👤 勇者自述 ───────────────────────────────────────┐ ║
║  │ 「吾乃来自混沌之地的全栈法师...」        ▼ [继续]   │ ║
║  └─────────────────────────────────────────────────────┘ ║
╚══════════════════════════════════════════════════════════╝
```

### 5.2 视觉设计要求

- **像素字体**：中文使用「丁卯点阵体」或「Zpix」，英文使用「Press Start 2P」
- **配色方案**：深色主题 (深蓝/深紫背景)，UI 元素使用 RPG 游戏风配色
- **边框样式**：所有面板使用像素风双线边框 (用 CSS box-shadow 或 border-image 实现)
- **动画效果**：
  - HP/MP/EXP 条填充动画
  - 属性数值跳动效果
  - 成就徽章解锁闪光
  - 装备品质发光效果 (CSS glow)
  - 技能星星逐个点亮
- **响应式**：移动端采用纵向卡片式布局，保留像素风格

### 5.3 交互功能

- **装备悬浮**：显示装备详情卡片
- **技能点击**：展开技能描述
- **任务展开/折叠**：点击任务标题展开详情
- **成就悬浮**：显示获得条件和时间
- **NPC 对话**：点击「继续」逐段展示自述
- **背景音乐**：可选 8-bit 背景音乐 (默认关闭)

---

## 6. 数据模型

### 6.1 核心 TypeScript 类型

```typescript
// 职业枚举
type CharacterClass =
  | "warrior"
  | "mage"
  | "ranger"
  | "assassin"
  | "artificer"
  | "sage"
  | "bard"
  | "paladin"
  | "druid"
  | "alchemist"
  | "necromancer"
  | "scribe";

// 阵营
type Alignment =
  | "lawful-good"
  | "neutral-good"
  | "chaotic-good"
  | "lawful-neutral"
  | "true-neutral"
  | "chaotic-neutral"
  | "lawful-evil"
  | "neutral-evil"
  | "chaotic-evil";

// 装备品质
type ItemRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

// 技能等级
type SkillLevel = 1 | 2 | 3 | 4 | 5;

// 任务类型
type QuestType = "main" | "side" | "daily" | "raid";

// 成就等级
type AchievementTier = "common" | "rare" | "epic" | "legendary";

// 物品类型
type InventoryItemType = "scroll" | "map" | "gem" | "letter" | "pigeon";

// 属性
interface Stats {
  str: number; // 1-20
  int: number;
  dex: number;
  con: number;
  wis: number;
  cha: number;
}

// 装备
interface Equipment {
  slot: "mainHand" | "offHand" | "head" | "chest" | "boots" | "ring" | "amulet";
  name: string;
  rarity: ItemRarity;
  description?: string;
  yearsUsed?: number;
}

// 技能
interface Skill {
  name: string;
  category: string;
  level: SkillLevel;
}

// 任务 (工作经历)
interface Quest {
  type: QuestType;
  title: string; // 项目名
  patron: string; // 公司名
  startDate: string;
  endDate?: string; // 空 = 进行中
  difficulty: number; // 1-5
  description: string[];
  rewards?: string;
}

// 成就
interface Achievement {
  name: string;
  tier: AchievementTier;
  date: string;
  description?: string;
}

// 公会 (教育/公司)
interface Guild {
  name: string;
  role: string; // 专业 or 职位
  startDate: string;
  endDate?: string;
  type: "training" | "guild" | "association";
  size?: "small" | "medium" | "large" | "legendary";
}

// 物品
interface InventoryItem {
  type: InventoryItemType;
  name: string;
  url?: string;
  description?: string;
}

// 完整角色数据
interface CharacterSheet {
  // 基本
  name: string;
  title: string;
  avatar: string; // 预设 ID 或自定义图片路径
  email?: string;
  phone?: string;
  location?: string;

  // 职业
  primaryClass: CharacterClass;
  secondaryClass?: CharacterClass;
  alignment: Alignment;
  level: number; // 0-99

  // 属性
  stats: Stats;
  hp: number; // 1-5
  mp: number; // 1-5

  // 技能 & 装备
  skills: Skill[];
  equipment: Equipment[];

  // 经历
  quests: Quest[];
  achievements: Achievement[];
  guilds: Guild[];

  // 其他
  inventory: InventoryItem[];
  bio: string[]; // 多段自述
}
```

---

## 7. 数据持久化方案

采用轻量级方案，不引入数据库：

### 7.1 存储策略

```
用户填写表单 → JSON 数据 → 编码为 URL-safe 字符串 → 拼入分享链接
```

具体方案：

1. **本地暂存**：表单填写过程中使用 `localStorage` 自动保存进度
2. **分享链接**：将 `CharacterSheet` JSON → `gzip` 压缩 → `base64url` 编码 → 拼入 URL path
   - URL 格式: `/r/[encodedData]`
   - 优点: 无需后端、无需数据库、数据完全在 URL 中
   - 缺点: URL 可能较长 (可用短链服务缓解)
3. **备选方案**：如果 URL 过长，可以引入 Vercel KV / Redis 存储，URL 仅存 ID

### 7.2 导出功能

- **截图导出**: 使用 `html2canvas` 或 `dom-to-image-more` 将面板渲染为 PNG
- **PDF 导出**: 可选后续功能
- **JSON 导出/导入**: 允许用户导出原始数据备份

---

## 8. 项目结构

```
pixel-resume/
├── public/
│   ├── fonts/                    # 像素字体文件
│   │   ├── zpix.woff2           # Zpix 中文像素字体
│   │   └── press-start-2p.woff2 # 英文像素字体
│   ├── sprites/                  # 像素精灵图
│   │   ├── avatars/             # 预设头像
│   │   ├── classes/             # 职业图标
│   │   ├── equipment/           # 装备图标
│   │   ├── items/               # 物品图标
│   │   └── achievements/        # 成就徽章
│   └── audio/                   # 可选: 8-bit 音效
│       ├── bgm.mp3
│       └── sfx/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # 全局布局 (像素字体加载)
│   │   ├── page.tsx             # 首页
│   │   ├── create/
│   │   │   └── page.tsx         # 分步表单页
│   │   └── r/
│   │       └── [data]/
│   │           └── page.tsx     # 角色面板展示页
│   ├── components/
│   │   ├── ui/                  # 像素风基础 UI 组件
│   │   │   ├── PixelBorder.tsx      # 像素边框容器
│   │   │   ├── PixelButton.tsx      # 像素按钮
│   │   │   ├── PixelInput.tsx       # 像素输入框
│   │   │   ├── PixelSelect.tsx      # 像素下拉选择
│   │   │   ├── PixelSlider.tsx      # 像素滑块
│   │   │   ├── PixelProgressBar.tsx # HP/MP/EXP 进度条
│   │   │   ├── PixelStars.tsx       # 星级评分
│   │   │   ├── PixelDialog.tsx      # NPC 对话框
│   │   │   └── PixelTooltip.tsx     # 悬浮提示
│   │   ├── form/               # 表单步骤组件
│   │   │   ├── StepBasicInfo.tsx
│   │   │   ├── StepClassAlignment.tsx
│   │   │   ├── StepStats.tsx
│   │   │   ├── StepSkills.tsx
│   │   │   ├── StepEquipment.tsx
│   │   │   ├── StepQuests.tsx
│   │   │   ├── StepAchievements.tsx
│   │   │   ├── StepGuild.tsx
│   │   │   ├── StepInventory.tsx
│   │   │   ├── StepBio.tsx
│   │   │   └── StepPreview.tsx
│   │   ├── panel/              # 角色面板展示组件
│   │   │   ├── CharacterPanel.tsx   # 面板主容器
│   │   │   ├── CharacterHeader.tsx  # 头像 + 基本信息 + HP/MP
│   │   │   ├── StatsPanel.tsx       # 属性雷达图
│   │   │   ├── EquipmentPanel.tsx   # 装备栏
│   │   │   ├── SkillTree.tsx        # 技能树
│   │   │   ├── QuestLog.tsx         # 任务日志
│   │   │   ├── AchievementList.tsx  # 成就列表
│   │   │   ├── GuildInfo.tsx        # 公会信息
│   │   │   ├── InventoryBar.tsx     # 背包物品
│   │   │   └── NpcDialog.tsx        # NPC 自述对话
│   │   └── shared/             # 共享组件
│   │       ├── RadarChart.tsx       # Canvas 雷达图
│   │       └── PixelTransition.tsx  # 页面过渡动画
│   ├── data/
│   │   ├── classes.ts           # 职业定义数据
│   │   ├── alignments.ts        # 阵营定义数据
│   │   ├── presetSkills.ts      # 预设技能库
│   │   ├── presetAvatars.ts     # 预设头像列表
│   │   └── rarityColors.ts      # 品质颜色映射
│   ├── hooks/
│   │   ├── useCharacterForm.ts  # 表单状态管理
│   │   ├── useLocalStorage.ts   # localStorage 持久化
│   │   └── useExport.ts         # 截图导出
│   ├── lib/
│   │   ├── codec.ts             # 数据编码/解码 (gzip + base64url)
│   │   ├── levelCalc.ts         # 等级 → 属性点/EXP 计算
│   │   └── types.ts             # TypeScript 类型定义
│   └── styles/
│       └── pixel.css            # 像素风全局样式 + 字体声明
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── plan.md                      # 本文件
```

---

## 9. 关键技术实现

### 9.1 像素风格 CSS

```css
/* 像素字体 */
@font-face {
  font-family: "Zpix";
  src: url("/fonts/zpix.woff2") format("woff2");
}

/* 全局像素渲染 */
* {
  image-rendering: pixelated;
}

/* 像素边框 (用 box-shadow 模拟) */
.pixel-border {
  box-shadow:
    /* 外边框 */
    -4px 0 0 0 #5a5a8f,
    4px 0 0 0 #5a5a8f,
    0 -4px 0 0 #5a5a8f,
    0 4px 0 0 #5a5a8f,
    /* 内边框 */ -2px 0 0 0 #8888c0,
    2px 0 0 0 #8888c0,
    0 -2px 0 0 #8888c0,
    0 2px 0 0 #8888c0;
}

/* 品质发光效果 */
.rarity-legendary {
  animation: legendary-glow 2s ease-in-out infinite;
  color: #ff8c00;
}
@keyframes legendary-glow {
  0%,
  100% {
    text-shadow:
      0 0 4px #ff8c00,
      0 0 8px #ff6600;
  }
  50% {
    text-shadow:
      0 0 8px #ff8c00,
      0 0 16px #ff6600;
  }
}
```

### 9.2 数据编码 (URL 分享)

```typescript
import pako from "pako";

export function encode(data: CharacterSheet): string {
  const json = JSON.stringify(data);
  const compressed = pako.deflate(json);
  // Uint8Array → base64url
  const base64 = btoa(String.fromCharCode(...compressed))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return base64;
}

export function decode(encoded: string): CharacterSheet {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const json = pako.inflate(bytes, { to: "string" });
  return JSON.parse(json);
}
```

### 9.3 截图导出

```typescript
import { toPng } from "html-to-image";

export async function exportAsImage(elementId: string) {
  const node = document.getElementById(elementId);
  if (!node) return;
  const dataUrl = await toPng(node, {
    pixelRatio: 2,
    backgroundColor: "#1a1a2e",
  });
  const link = document.createElement("a");
  link.download = "my-rpg-resume.png";
  link.href = dataUrl;
  link.click();
}
```

### 9.4 雷达图 (Canvas)

使用 Canvas 绘制六边形雷达图，保持像素风格：

- 不使用图表库，手写 Canvas 绘制
- 使用整数坐标避免抗锯齿
- 填充色半透明，边缘用实色线条
- 各轴端点标注属性名和数值

---

## 10. 依赖清单

```json
{
  "dependencies": {
    "next": "^15",
    "react": "^19",
    "react-dom": "^19",
    "pako": "^2.1", // gzip 压缩
    "html-to-image": "^1.11" // 截图导出
  },
  "devDependencies": {
    "typescript": "^5.7",
    "tailwindcss": "^4",
    "@tailwindcss/postcss": "^4",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/pako": "^2"
  }
}
```

> 原则：尽量少引入依赖。雷达图手写 Canvas，不用图表库。表单状态用 React 原生 hooks 管理，不引入表单库。

---

## 11. 实施阶段

### Phase 1: 基础搭建

- [ ] 初始化 Next.js 项目 + Tailwind 配置
- [ ] 集成像素字体 (Zpix + Press Start 2P)
- [ ] 搭建像素风基础 UI 组件库 (PixelBorder, PixelButton, PixelInput 等)
- [ ] 定义完整 TypeScript 类型
- [ ] 配置路由结构

### Phase 2: 表单系统

- [ ] 实现分步表单框架 (进度条, 步骤切换)
- [ ] 逐步实现 10 个表单步骤组件
- [ ] 实现 localStorage 自动保存
- [ ] 属性分配器 (总点数限制 + 滑块交互)
- [ ] 技能选择器 (预设库 + 自定义)

### Phase 3: 角色面板

- [ ] 实现角色面板主布局
- [ ] 头部区域 (头像 + 基本信息 + HP/MP/EXP 条)
- [ ] 属性雷达图 (Canvas)
- [ ] 装备栏 (品质发光 + 悬浮详情)
- [ ] 技能树展示
- [ ] 任务日志 (展开/折叠)
- [ ] 成就徽章
- [ ] 公会信息
- [ ] 背包物品栏
- [ ] NPC 对话框 (自述)

### Phase 4: 分享 & 导出

- [ ] 实现数据编码/解码 (gzip + base64url)
- [ ] 分享链接生成
- [ ] 截图导出 (html-to-image)
- [ ] 复制链接按钮

### Phase 5: 打磨

- [ ] 像素风动画效果 (HP/MP 条, 成就解锁, 品质发光)
- [ ] 页面过渡动画
- [ ] 移动端适配
- [ ] 首页设计与实现
- [ ] 可选: 背景音乐系统
- [ ] 可选: 暗色/亮色主题切换
- [ ] 可选: 多语言支持 (中/英)

---

## 12. 设计参考

- **配色**：深蓝底 `#1a1a2e` / 面板背景 `#16213e` / 边框 `#5a5a8f` / 高亮 `#e2b714`
- **经典 RPG UI 参考**：勇者斗恶龙状态面板、最终幻想菜单、暗黑破坏神角色面板
- **品质配色**：白色 `#ffffff` → 绿色 `#1eff00` → 蓝色 `#0070dd` → 紫色 `#a335ee` → 橙色 `#ff8000`
