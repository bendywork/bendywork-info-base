# 独立开发者基石项目管理系统（Bendywork Info Base）

一个面向独立开发者的基础项目管理系统模板。  
它基于 Next.js 16 + shadcn/ui 构建，内置认证、组织协作、权限导航、看板、数据表格、多主题与国际化能力，可作为你长期迭代的后台基座。

## 项目定位

本项目不是“一次性演示模板”，而是用于持续扩展的基础工程，适合用于：

- 客户项目交付后台
- 个人 SaaS 后台控制台
- 团队协作与任务管理面板
- 数据运营与业务管理系统

核心目标：

- 快速启动：开箱即用，减少 0→1 搭建成本
- 易于扩展：按功能模块分层，便于长期维护
- 稳定可演进：保持工程规范，支持后续模块化开发

## 技术栈

- 框架：Next.js 16（App Router） + React 19
- 语言：TypeScript（strict）
- UI：shadcn/ui + Tailwind CSS v4
- 认证与组织：Clerk（支持 Organizations/Billing）
- 状态与表单：Zustand、React Hook Form、Zod、nuqs
- 图表与表格：Recharts、TanStack Table
- 错误监控：Sentry（可选）
- 工程化：ESLint、Prettier、Husky、lint-staged

## 核心能力

- 认证体系：登录/注册/用户资料管理
- 工作空间：多组织切换与团队管理
- 权限导航：基于角色/权限/订阅方案的菜单过滤
- 业务页面：概览仪表盘、产品表格、看板模块
- 主题系统：内置多套主题，可快速定制品牌风格
- 国际化：已接入中英文语言能力

## 中文化与国际化

本项目默认支持中文场景，已具备完整国际化能力：

- 服务端：根据浏览器语言与 Cookie 自动解析语言
- 页面层：自动设置 `html lang` 与全局语言上下文
- 客户端：通过统一 i18n Provider 与 Hook 获取文案
- 认证模块：Clerk 已按语言切换本地化文案

如果你要做中文优先交付，建议：

- 新增页面文案时先提供中文，再补英文映射
- 功能命名、字段标签、提示语统一中文业务术语
- 报错提示按“可理解、可操作、可恢复”三原则编写

## 目录结构（核心）

```text
src
├── app/              # 路由层（Next.js App Router）
├── features/         # 业务模块（按功能拆分）
├── components/       # 通用组件与布局组件
├── config/           # 导航、表格等配置
├── hooks/            # 可复用 hooks
├── lib/              # 工具方法与 i18n
├── styles/           # 全局样式与主题样式
└── types/            # 统一类型定义
```

## 本地开发

### 1) Node 版本

本项目使用 Next.js 16，建议使用 Node.js `24.11.0`（仓库内 `.nvmrc` 已固定）。

```bash
nvm use 24.11.0
```

### 2) 安装依赖

优先使用 Bun，也支持 npm。

```bash
bun install
```

或

```bash
npm install
```

### 3) 配置环境变量

复制环境变量模板：

```bash
cp env.example.txt .env.local
```

关键变量分组：

- Clerk：认证、组织、计费相关
- Sentry：错误监控相关（可选）

提示：Clerk 支持 keyless 模式，初期可先不填完整密钥进行本地体验。

### 4) 启动开发环境

```bash
bun run dev
```

或

```bash
npm run dev
```

默认访问地址：

- http://localhost:3000

## 常用命令

```bash
# 开发
bun run dev

# 打包
bun run build

# 生产启动
bun run start

# 代码检查
bun run lint
bun run lint:strict

# 自动修复与格式化
bun run lint:fix
bun run format
bun run format:check
```

如果你使用 npm，可将 `bun run` 替换为 `npm run`。

## 业务扩展建议（面向独立开发者）

建议按以下顺序迭代：

1. 统一数据模型：项目、任务、成员、标签、里程碑
2. 接入真实数据源：先服务端动作（Server Actions），再逐步抽离 API 层
3. 补齐权限闭环：客户端导航过滤 + 服务端鉴权校验
4. 搭建可观测性：错误监控、日志、关键路径埋点
5. 建立交付规范：模板化页面、表单校验模型（Schema）、列表筛选协议

## 可选清理

如果你要裁剪模板内的演示模块，可使用仓库内清理脚本（`__CLEANUP__`）按需移除功能。

## 相关文档

- Clerk 配置：`docs/clerk_setup.md`
- 导航权限模型：`docs/nav-rbac.md`
- 主题系统：`docs/themes.md`

## 开源协议

MIT
