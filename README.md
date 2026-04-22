# Pixel Resume — 像素风 RPG 角色面板简历生成器

将你的简历变成一张 RPG 角色面板。填写简历信息，系统自动映射为像素风角色数据，生成可分享的角色面板页面。

## 特性

- **RPG 角色创建体验**：10 步分步表单，模拟经典 RPG 角色创建流程
- **完整映射系统**：12 种职业、9 种阵营、6 维属性、装备品质、技能树、任务日志、成就徽章
- **像素风视觉**：双线像素边框、HP/MP/EXP 血条动画、品质发光效果、等宽像素字体
- **无需后端**：数据通过 gzip + base64url 编码到 URL，纯前端分享
- **截图导出**：一键导出角色面板为 PNG 图片

## 截图

<img width="1248" height="3432" alt="image" src="https://github.com/user-attachments/assets/a64b0ece-8a92-4400-880c-659680afcae4" />
<img width="2880" height="1564" alt="image" src="https://github.com/user-attachments/assets/9c15f8a0-6539-4220-ba96-02e3f8efb409" />
<img width="2880" height="1564" alt="image" src="https://github.com/user-attachments/assets/7dc572a9-3ef6-4093-b37c-0f8bc6df7e4a" />

## RPG 映射规则

| 简历字段    | RPG 对应                           |
| ----------- | ---------------------------------- |
| 姓名 / 职位 | 角色名 / 称号                      |
| 职业方向    | 职业 (战士/法师/游侠等 12 种)      |
| 工作年限    | 等级 (Lv.1 ~ Lv.99)                |
| 能力自评    | 六维属性 (STR/INT/DEX/CON/WIS/CHA) |
| 技术栈      | 技能树 (分类 + 1-5 星熟练度)       |
| 常用工具    | 装备栏 (7 槽位 + 品质等级)         |
| 工作经历    | 任务日志 (主线/支线/团队副本)      |
| 证书奖项    | 成就徽章 (普通→稀有→史诗→传说)     |
| 教育背景    | 公会 / 训练营                      |
| 作品链接    | 背包物品 (卷轴/地图/宝石)          |
| 自我评价    | NPC 对话框                         |

## 技术栈

- **框架**：Next.js 15 (App Router)
- **样式**：Tailwind CSS 4
- **语言**：TypeScript
- **部署**：Vercel

## 快速开始

```bash
pnpm install
pnpm dev
```

打开 http://localhost:3000 开始创建你的 RPG 简历。

## 项目结构

```
src/
├── app/
│   ├── page.tsx              # 首页
│   ├── create/page.tsx       # 分步表单
│   └── r/[data]/page.tsx     # 角色面板展示 (分享页)
├── components/
│   ├── form/                 # 10 步表单组件
│   └── panel/                # 角色面板展示组件
├── data/                     # 职业、阵营、预设技能等数据
├── hooks/                    # localStorage 持久化等
├── lib/                      # 类型定义、编解码、等级计算
└── styles/pixel.css          # 像素风全局样式
```

## 开发背景

本项目使用 **Claude + MiniMax 多模型工作流** 开发：

1. **Claude Opus** 生成完整设计方案 (827 行 plan.md)
2. **MiniMax M2.7** 根据方案生成全部项目代码 (~4000 行)
3. **MiniMax M2.7** 自测修 Bug + 体验调整

总 API 耗时 18 分 22 秒，Claude 费用 $0.70。
