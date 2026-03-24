# Bendywork Info Base

一个基于 Next.js 16 的基础管理系统底座，面向“先上线到 Vercel，再按计划持续迭代”的开发方式。

当前版本已经从原始模板底座切换为我们自己的业务基线：

- 不开放注册
- 只支持 GitHub OAuth 登录和邮箱验证码登录
- 用户主身份就是 GitHub 用户名
- 工作区、团队、用户、角色、权限、通知、看板、工单作为核心模块
- PostgreSQL 使用 Neon
- Redis 使用 Upstash
- S3 配置已预留，后续可直接接文件上传

## 当前定位

这个项目不是通用演示模板了，而是你后续持续做后台管理系统的基础盘。

当前阶段我们优先保留和整理的是：

- 仪表盘
- 工作区
- 团队管理
- 用户管理
- 角色管理
- 权限管理
- 站内消息
- 看板
- 工单系统
- 主题能力

已经明确去掉或不再继续沿用的内容：

- 旧第三方认证体系
- 旧组织与计费依赖
- 旧监控集成
- 对外开放注册
- 原模板里与当前业务无关的授权和计费页面

## 技术栈

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui
- NextAuth.js
- Drizzle ORM
- Neon PostgreSQL
- Upstash Redis
- S3-compatible object storage scaffold
- Bun 或 npm

## 认证模型

### 1. GitHub 登录

- 用户必须先被录入到 `users` 表
- 录入时只需要维护 `github_username`
- GitHub 授权成功后，系统会读取 GitHub 用户名并与库内用户匹配
- 匹配成功且用户状态为 `active` 才允许登录

### 2. 邮箱验证码登录

- 不单独注册账户
- 只有已授权邮箱才能申请验证码
- 验证码存储在 Upstash Redis
- 发送邮件当前预留为 Resend 接口
- 如果邮件服务未配置，开发环境会返回 `devCode` 方便联调

### 3. 账户规则

- 系统账户主键仍然是数据库 `id`
- 业务身份主标识是 `github_username`
- 用户管理里新增用户，本质就是录入 GitHub 用户名
- 不需要单独用户名/密码体系

## 当前数据模型

核心表已经在 [src/lib/db/schema.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/db/schema.ts) 里预留：

- `users`
- `workspaces`
- `workspace_members`
- `teams`
- `roles`
- `permissions`
- `role_permissions`
- `team_members`
- `notifications`
- `tickets`

数据库未配置时，系统会回退到演示数据，方便继续做 UI 和流程迭代。

## 本地启动

### 1. Node 版本

```bash
nvm use 24.11.0
```

### 2. 安装依赖

```bash
npm install
```

或

```bash
bun install
```

### 3. 配置环境变量

```bash
cp env.example.txt .env.local
```

重点配置项：

- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `GITHUB_ID`
- `GITHUB_SECRET`
- `DATABASE_URL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `S3_*`

详细说明见 [docs/auth-infra.md](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/docs/auth-infra.md)。

### 4. 推送数据库结构

```bash
npm run db:push
```

### 5. 启动开发环境

```bash
npm run dev
```

## 初始管理员录入

系统不允许注册，所以至少要先录一个可登录用户。

示例 SQL：

```sql
insert into users (
  github_username,
  email,
  display_name,
  system_role,
  status,
  email_login_enabled
)
values (
  'juzi',
  'juzi@example.com',
  '橘色',
  'super_admin',
  'active',
  true
);
```

如果这个用户要进入某个工作区，还要追加 `workspace_members` 记录。

## Vercel 部署

Vercel 部署建议按这个顺序：

1. 在 GitHub 建 OAuth App
2. 在 Neon 建 PostgreSQL 数据库
3. 在 Upstash 建 Redis
4. 在 Vercel 项目里录入环境变量
5. 首次部署前执行一次 `npm run db:push`
6. 部署后用 GitHub 登录测试基础链路

GitHub OAuth 回调地址：

- 本地：`http://localhost:3000/api/auth/callback/github`
- 生产：`https://你的域名/api/auth/callback/github`

## 目录约定

- 路由层：`src/app`
- 业务模块：`src/features`
- 通用组件：`src/components`
- 基础设施：`src/lib`
- 配置：`src/config`
- 文档：`docs`

## 重要文件

- 认证配置：[src/auth.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/auth.ts)
- 环境变量解析：[src/lib/env.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/env.ts)
- 数据库入口：[src/lib/db/index.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/db/index.ts)
- 数据库 Schema：[src/lib/db/schema.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/db/schema.ts)
- Redis 入口：[src/lib/redis.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/redis.ts)
- S3 入口：[src/lib/storage/s3.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/storage/s3.ts)
- 平台服务层：[src/lib/platform/service.ts](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/src/lib/platform/service.ts)

## 迭代管理

- 计划看板：[Plan.md](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/Plan.md)
- 维护手册：[maintain.md](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/maintain.md)
- 版本记录：[CHANGELOG.md](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/CHANGELOG.md)
- 权限模型说明：[docs/nav-rbac.md](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/docs/nav-rbac.md)
- 认证与基础设施配置：[docs/auth-infra.md](/Users/scx/data/codeData/javascript/nextjs/bendywork-info-base/docs/auth-infra.md)

## 下一步建议

按当前仓库状态，最自然的下一轮迭代是：

1. 继续补 Node 24 对齐、`lint` 恢复和管理端最小验证清单
2. 再做通知中心和工单系统的状态流转、关联约束与详情能力
3. 然后接文件上传、审计日志查看和看板落库联动
