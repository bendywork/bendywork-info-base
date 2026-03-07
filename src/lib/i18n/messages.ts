export type Locale = 'en' | 'zh';

export const defaultLocale: Locale = 'en';

export const messages: Record<Locale, Record<string, string>> = {
  en: {
    'auth.login': 'Login',
    'auth.signUp': 'Sign Up',
    'auth.logo': 'Logo',
    'auth.quote':
      '“This starter template has saved me countless hours of work and helped me deliver projects to my clients faster than ever before.”',
    'auth.quoteAuthor': 'Random Dude',
    'auth.agreePrefix': 'By clicking continue, you agree to our',
    'auth.termsOfService': 'Terms of Service',
    'auth.privacyPolicy': 'Privacy Policy',
    'auth.and': 'and',
    'sidebar.overview': 'Overview',
    'sidebar.profile': 'Settings',
    'sidebar.billing': 'Billing',
    'sidebar.theme': 'Theme',
    'sidebar.notifications': 'Notifications',
    'search.placeholder': 'Search...',
    'kbar.navigation': 'Navigation',
    'kbar.goTo': 'Go to {target}',
    'nav.dashboard': 'Dashboard',
    'nav.workspaces': 'Workspaces',
    'nav.teams': 'Teams',
    'nav.kanban': 'Kanban',
    'nav.pro': 'Pro',
    'nav.exclusive': 'Exclusive',
    'nav.account': 'Account',
    'nav.profile': 'Profile',
    'nav.billing': 'Billing',
    'nav.login': 'Login',
    'usernav.profile': 'Profile',
    'usernav.billing': 'Billing',
    'usernav.settings': 'Settings',
    'usernav.newTeam': 'New Team',
    'settings.account': 'Settings',
    'infobar.defaultTitle': 'Documentation',
    'infobar.defaultSectionTitle': 'Getting Started',
    'infobar.defaultSectionDescription':
      'Learn how to get started with this application.',
    'infobar.defaultLinkTitle': 'Installation Guide',
    'infobar.learnMore': 'Learn more',
    'infobar.noContent': 'No content available',
    'workspaces.title': 'Workspaces',
    'workspaces.description': 'Manage your workspaces and switch between them',
    'team.title': 'Team Management',
    'team.description':
      'Manage your workspace team, members, roles, security and more.',
    'billing.title': 'Billing & Plans',
    'billing.description':
      'Manage your subscription and usage limits for {orgName}',
    'billing.noOrgTitle': 'No Organization Selected',
    'billing.noOrgDescription':
      'Please select or create an organization to view billing information.',
    'billing.alert':
      'Plans and subscriptions are managed through Clerk Billing. Subscribe to a plan to unlock features and higher limits.',
    'billing.availablePlans': 'Available Plans',
    'billing.choosePlan': "Choose a plan that fits your organization's needs",
    'about.title': 'About',
    'about.subtitle': 'Learn more about this project',
    'about.openSourceTitle': 'Open-Source Project',
    'about.openSourceBody':
      'This is an open-source Next.js admin dashboard starter built with modern web technologies. It provides a solid foundation for building powerful admin interfaces and dashboards. The source code is freely available for developers to use, modify, and distribute.',
    'about.demoTitle': 'Demo Purpose',
    'about.demoBody':
      'This application serves as a demo for demonstration purposes. It showcases the features, components, and capabilities of the admin dashboard starter. Feel free to explore the interface, test the functionality, and evaluate if it meets your project requirements.',
    'about.authTitle': 'Authentication by Clerk',
    'about.authBody':
      'Authentication for this application is securely handled by Clerk, a modern authentication and user management platform. Clerk provides secure sign-in, session management, and user data protection out of the box.',
    'about.privacyTitle': 'Data Privacy',
    'about.privacyBody':
      'We take your privacy seriously. No personal data is misused, shared, or sold to third parties. Any information collected during your use of this demo application is used solely for the purpose of providing the demonstration experience and is handled in accordance with best practices for data protection.',
    'about.footer': 'Built with Next.js, Tailwind CSS, and shadcn/ui',
    'privacy.title': 'Privacy Policy',
    'privacy.introductionTitle': 'Introduction',
    'privacy.introductionBody':
      'This Privacy Policy explains how we handle your personal information when you use our application. We are committed to protecting your privacy and ensuring transparency about our data practices. Please read this policy carefully to understand how we collect, use, and safeguard your information.',
    'privacy.collectionTitle': 'Data Collection',
    'privacy.collectionBody':
      'Our application collects minimal data necessary for authentication purposes. When you sign in using our authentication provider, we receive basic profile information such as your email address and name. This data is used solely to identify you within the application and provide personalized access to features.',
    'privacy.authTitle': 'Authentication by Clerk',
    'privacy.authBody':
      'Our application uses Clerk to handle user authentication securely. All authentication processes, including sign-up, sign-in, and password management, are managed by Clerk. For detailed information about how Clerk processes and protects your data, please review their Privacy Policy.',
    'privacy.noMisuseTitle': 'No Data Misuse',
    'privacy.noMisuseBody':
      'We take your privacy seriously. We want to assure you that your personal data is never sold, rented, or shared with third parties for marketing or commercial purposes. Your information is used exclusively for the intended functionality of this application and is never misused or exploited in any way.',
    'privacy.demoTitle': 'Demo Application',
    'privacy.demoBody':
      'Please note that this is a demo application created for demonstration and educational purposes. It showcases various features and technologies but should not be considered a production-ready service. Any data you provide may be temporary and could be removed at any time as part of regular maintenance.',
    'privacy.contactTitle': 'Contact Us',
    'privacy.contactBody':
      'If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please feel free to contact us at',
    'privacy.lastUpdated': 'Last updated: February 2026',
    'terms.title': 'Terms of Service',
    'terms.lastUpdated': 'Last updated: {date}',
    'terms.introductionTitle': 'Introduction',
    'terms.introductionBody':
      'Welcome to our application. These Terms of Service govern your access to and use of our platform. By accessing or using this application, you agree to be bound by these terms. Please read them carefully before proceeding to use our services.',
    'terms.demoTitle': 'Demo Purpose',
    'terms.demoBody':
      'This application is provided solely for demonstration and educational purposes. It is not intended for production use, and we make no guarantees regarding its suitability for any specific purpose. All data and functionality are provided as-is for showcasing features and capabilities only.',
    'terms.openSourceTitle': 'Open Source',
    'terms.openSourceBody':
      'This is an open-source project. The source code is available for review, modification, and distribution under the applicable open-source license. We encourage community contributions and feedback to help improve the project. Please refer to the project repository for licensing details and contribution guidelines.',
    'terms.noWarrantyTitle': 'No Warranty',
    'terms.noWarrantyBody':
      'This application is provided “as is” without any warranties of any kind, either express or implied. We expressly disclaim all warranties, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the application will be uninterrupted, timely, secure, or error-free.',
    'terms.dataUsageTitle': 'Data Usage',
    'terms.dataUsageBody':
      'Any data you provide while using this demo application may be stored temporarily for the purpose of demonstrating functionality. We do not guarantee the security or privacy of any data entered into this demo application. Please do not enter sensitive, personal, or confidential information. Data may be deleted or reset at any time without notice.',
    'terms.changesTitle': 'Changes to These Terms',
    'terms.changesBody':
      'We reserve the right to modify or replace these Terms of Service at any time at our sole discretion. It is your responsibility to review these terms periodically for changes. Your continued use of the application following the posting of any changes constitutes acceptance of those changes.',
    'terms.contact':
      'If you have any questions about these Terms of Service, please refer to the project documentation or repository for more information.',
    'infoconfig.workspaces.title': 'Workspaces Management',
    'infoconfig.workspaces.overview.title': 'Overview',
    'infoconfig.workspaces.overview.description':
      'The Workspaces page allows you to manage your workspaces and switch between them. This feature is powered by Clerk Organizations, which enables multi-tenant workspace management. You can view all available workspaces, create new ones, and switch your active workspace.',
    'infoconfig.workspaces.overview.link': 'Clerk Organizations Documentation',
    'infoconfig.workspaces.create.title': 'Creating Workspaces',
    'infoconfig.workspaces.create.description':
      'To create a new workspace, click the "Create Organization" button. You will be prompted to enter a workspace name and configure initial settings. Once created, you can switch to the new workspace and start managing it.',
    'infoconfig.workspaces.create.link': 'Multi-tenant Authentication Guide',
    'infoconfig.workspaces.switch.title': 'Switching Workspaces',
    'infoconfig.workspaces.switch.description':
      'You can switch between workspaces by clicking on a workspace in the list. The selected workspace becomes your active organization context, and all organization-specific features will use this workspace.',
    'infoconfig.workspaces.features.title': 'Workspace Features',
    'infoconfig.workspaces.features.description':
      'Each workspace operates independently with its own team members, roles, permissions, and billing. This allows you to manage multiple projects or teams within a single account while keeping their data and settings separate.',
    'infoconfig.workspaces.serverChecks.title': 'Server-Side Permission Checks',
    'infoconfig.workspaces.serverChecks.description':
      "This application follows Clerk's recommended patterns for multi-tenant authentication. Server-side permission checks ensure that users can only access resources for their active organization.",
    'infoconfig.team.title': 'Team Management',
    'infoconfig.team.overview.title': 'Overview',
    'infoconfig.team.overview.description':
      "The Team Management page allows you to manage your workspace team, including members, roles, security settings, and more. This page provides comprehensive organization management through Clerk's OrganizationProfile component.",
    'infoconfig.team.overview.link': 'Clerk Organizations Documentation',
    'infoconfig.team.members.title': 'Managing Team Members',
    'infoconfig.team.members.description':
      'You can add, remove, and manage team members from this page. Invite new members by email, assign roles, and control their access levels. Each member can have different permissions based on their role.',
    'infoconfig.team.roles.title': 'Roles and Permissions',
    'infoconfig.team.roles.description':
      'Configure default roles and permissions in the Clerk Dashboard under Organizations settings. Roles define what actions team members can perform within the workspace. Common roles include admin, member, and custom roles you define.',
    'infoconfig.team.roles.link': 'Clerk Organizations Documentation',
    'infoconfig.team.security.title': 'Security Settings',
    'infoconfig.team.security.description':
      "Manage security settings for your workspace, including authentication requirements, session management, and access controls. These settings help protect your organization's data and resources.",
    'infoconfig.team.settings.title': 'Organization Settings',
    'infoconfig.team.settings.description':
      'Configure general organization settings such as name, logo, and other workspace preferences. These settings apply to the entire workspace and affect all team members.',
    'infoconfig.team.rbac.title': 'Navigation RBAC System',
    'infoconfig.team.rbac.description':
      'The application includes a fully client-side navigation filtering system using the `useNav` hook. It supports `requireOrg`, `permission`, and `role` checks for instant access control. Navigation items are configured in `src/config/nav-config.ts` with `access` properties.',
    'infoconfig.billing.title': 'Billing & Plans',
    'infoconfig.billing.overview.title': 'Overview',
    'infoconfig.billing.overview.description':
      "The Billing page allows you to manage your organization's subscription and usage limits. Plans and subscriptions are managed through Clerk Billing for B2B, which provides organization-level subscription management with integrated Stripe payment processing.",
    'infoconfig.billing.overview.link': 'Clerk Billing Documentation',
    'infoconfig.billing.plans.title': 'Available Plans',
    'infoconfig.billing.plans.description':
      'View and subscribe to available plans through the pricing table. Plans are created and managed in the Clerk Dashboard. Toggle "Publicly available" on plans to show them in the pricing table. Common plans include free, pro, and team tiers.',
    'infoconfig.billing.plans.link': 'Clerk Dashboard - Plans',
    'infoconfig.billing.features.title': 'Plan Features',
    'infoconfig.billing.features.description':
      'Each plan can include specific features that unlock functionality in the application. Features are added to plans in the Clerk Dashboard and can be checked in code using the `has()` function with `feature` checks.',
    'infoconfig.billing.access.title': 'Access Control',
    'infoconfig.billing.access.description':
      'Plans and features are used for access control throughout the application. Server-side checks use the `has()` function to verify plan or feature access. Client-side protection uses the `<Protect>` component to conditionally render content based on subscription status.',
    'infoconfig.billing.cost.title': 'Billing Cost Structure',
    'infoconfig.billing.cost.description':
      "Clerk Billing costs 0.7% per transaction, plus transaction fees paid directly to Stripe. Clerk Billing is not the same as Stripe Billing - plans and pricing are managed through the Clerk Dashboard and won't sync with existing Stripe products. Clerk uses Stripe only for payment processing.",
    'infoconfig.billing.setup.title': 'Setup Requirements',
    'infoconfig.billing.setup.description':
      "To enable billing, navigate to Billing Settings in the Clerk Dashboard and enable billing for your application. Choose between Clerk's development gateway (for testing) or your own Stripe account (for production). Note: A Stripe account created for development cannot be used for production.",
    'infoconfig.billing.setup.link': 'Billing Settings',
    'infoconfig.billing.beta.title': 'Beta Status',
    'infoconfig.billing.beta.description':
      'Billing is currently in Beta and its APIs are experimental and may undergo breaking changes. To mitigate potential disruptions, we recommend pinning your SDK and `clerk-js` package versions.'
  },
  zh: {
    'auth.login': '登录',
    'auth.signUp': '注册',
    'auth.logo': '标识',
    'auth.quote':
      '“这个起始模板帮我节省了大量开发时间，让我能更快地为客户交付项目。”',
    'auth.quoteAuthor': '示例用户',
    'auth.agreePrefix': '点击继续即表示你同意我们的',
    'auth.termsOfService': '服务条款',
    'auth.privacyPolicy': '隐私政策',
    'auth.and': '和',
    'sidebar.overview': '概览',
    'sidebar.profile': '设置',
    'sidebar.billing': '计费',
    'sidebar.theme': '主题',
    'sidebar.notifications': '通知',
    'search.placeholder': '搜索...',
    'kbar.navigation': '导航',
    'kbar.goTo': '前往 {target}',
    'nav.dashboard': '仪表盘',
    'nav.workspaces': '工作区',
    'nav.teams': '团队',
    'nav.kanban': '看板',
    'nav.pro': '高级版',
    'nav.exclusive': '专属功能',
    'nav.account': '账户',
    'nav.profile': '个人资料',
    'nav.billing': '计费',
    'nav.login': '登录',
    'usernav.profile': '个人资料',
    'usernav.billing': '计费',
    'usernav.settings': '设置',
    'usernav.newTeam': '新建团队',
    'settings.account': '设置',
    'infobar.defaultTitle': '文档',
    'infobar.defaultSectionTitle': '快速开始',
    'infobar.defaultSectionDescription': '了解如何开始使用本应用。',
    'infobar.defaultLinkTitle': '安装指南',
    'infobar.learnMore': '了解更多',
    'infobar.noContent': '暂无内容',
    'workspaces.title': '工作区',
    'workspaces.description': '管理你的工作区并在不同工作区之间切换',
    'team.title': '团队管理',
    'team.description': '管理工作区团队、成员、角色、安全策略等信息。',
    'billing.title': '计费与套餐',
    'billing.description': '管理 {orgName} 的订阅与用量限制',
    'billing.noOrgTitle': '未选择组织',
    'billing.noOrgDescription': '请先选择或创建一个组织以查看计费信息。',
    'billing.alert':
      '套餐和订阅由 Clerk Billing 管理。订阅套餐后可解锁更多功能和更高额度。',
    'billing.availablePlans': '可用套餐',
    'billing.choosePlan': '选择最适合你组织需求的套餐',
    'about.title': '关于',
    'about.subtitle': '了解此项目的更多信息',
    'about.openSourceTitle': '开源项目',
    'about.openSourceBody':
      '这是一个基于现代 Web 技术构建的开源 Next.js 管理后台起始模板。它为构建强大的后台界面和仪表盘提供了稳固基础。源码可自由使用、修改与分发。',
    'about.demoTitle': '演示用途',
    'about.demoBody':
      '本应用仅用于演示，展示了该管理后台模板的功能、组件与能力。你可以自由浏览界面、测试功能，并评估其是否符合你的项目需求。',
    'about.authTitle': '由 Clerk 提供认证',
    'about.authBody':
      '本应用的身份认证由 Clerk 安全处理。Clerk 是现代化认证与用户管理平台，开箱即用地提供安全登录、会话管理和用户数据保护能力。',
    'about.privacyTitle': '数据隐私',
    'about.privacyBody':
      '我们重视你的隐私。不会滥用、共享或出售个人数据给第三方。你在演示中产生的信息仅用于提供演示体验，并按数据保护最佳实践处理。',
    'about.footer': '基于 Next.js、Tailwind CSS 与 shadcn/ui 构建',
    'privacy.title': '隐私政策',
    'privacy.introductionTitle': '简介',
    'privacy.introductionBody':
      '本隐私政策说明你使用本应用时，我们如何处理个人信息。我们致力于保护你的隐私并对数据实践保持透明。请仔细阅读以了解我们如何收集、使用和保护你的信息。',
    'privacy.collectionTitle': '数据收集',
    'privacy.collectionBody':
      '本应用仅收集认证所需的最少数据。你通过认证服务登录时，我们会获得基础资料（如邮箱和姓名）。这些数据仅用于识别身份并提供个性化功能访问。',
    'privacy.authTitle': '由 Clerk 提供认证',
    'privacy.authBody':
      '本应用使用 Clerk 安全处理用户认证。包括注册、登录和密码管理在内的认证流程均由 Clerk 负责。关于 Clerk 如何处理与保护数据，请参阅其隐私政策。',
    'privacy.noMisuseTitle': '不滥用数据',
    'privacy.noMisuseBody':
      '我们郑重承诺：你的个人数据不会被出售、出租或用于营销目的分享给第三方。你的信息仅用于本应用预期功能，不会被滥用。',
    'privacy.demoTitle': '演示应用说明',
    'privacy.demoBody':
      '请注意本应用仅用于演示与教学，不应视为生产级服务。你提交的数据可能是临时的，并可能在日常维护中被清理。',
    'privacy.contactTitle': '联系我们',
    'privacy.contactBody': '如你对本隐私政策或数据实践有任何问题，请联系：',
    'privacy.lastUpdated': '最后更新：2026 年 2 月',
    'terms.title': '服务条款',
    'terms.lastUpdated': '最后更新：{date}',
    'terms.introductionTitle': '简介',
    'terms.introductionBody':
      '欢迎使用本应用。本服务条款约束你对平台的访问与使用。访问或使用本应用即表示你同意受这些条款约束。请在继续使用前仔细阅读。',
    'terms.demoTitle': '演示用途',
    'terms.demoBody':
      '本应用仅用于演示与教学，不适用于生产环境。我们不对其适用性作任何保证。所有数据与功能均按“现状”提供，仅用于展示能力。',
    'terms.openSourceTitle': '开源说明',
    'terms.openSourceBody':
      '本项目为开源项目。源码可在适用开源许可下被查看、修改和分发。欢迎社区贡献与反馈以持续改进项目。许可与贡献细则请查看项目仓库。',
    'terms.noWarrantyTitle': '免责声明',
    'terms.noWarrantyBody':
      '本应用按“现状”提供，不附带任何明示或暗示保证。我们明确否认包括但不限于适销性、特定用途适用性与不侵权在内的保证，不保证服务持续可用、及时、安全或无错误。',
    'terms.dataUsageTitle': '数据使用',
    'terms.dataUsageBody':
      '你在演示应用中提供的数据可能会被临时存储以展示功能。我们不保证演示环境中数据的安全性与隐私性。请勿输入敏感或机密信息。数据可在无通知情况下被删除或重置。',
    'terms.changesTitle': '条款变更',
    'terms.changesBody':
      '我们保留随时修改或替换本条款的权利。你有责任定期查看变更。变更发布后继续使用本应用即视为接受变更。',
    'terms.contact':
      '如你对本服务条款有疑问，请查阅项目文档或仓库获取更多信息。',
    'infoconfig.workspaces.title': '工作区管理',
    'infoconfig.workspaces.overview.title': '概览',
    'infoconfig.workspaces.overview.description':
      '工作区页面用于管理工作区并进行切换。该能力由 Clerk Organizations 提供，支持多租户工作区管理。你可以查看所有可用工作区、创建新工作区并切换当前激活工作区。',
    'infoconfig.workspaces.overview.link': 'Clerk Organizations 文档',
    'infoconfig.workspaces.create.title': '创建工作区',
    'infoconfig.workspaces.create.description':
      '点击“Create Organization”按钮可创建新工作区。系统会提示输入工作区名称并配置初始设置。创建后即可切换并开始管理。',
    'infoconfig.workspaces.create.link': '多租户认证指南',
    'infoconfig.workspaces.switch.title': '切换工作区',
    'infoconfig.workspaces.switch.description':
      '你可以点击列表中的工作区进行切换。被选中的工作区将成为当前组织上下文，所有组织相关功能都会基于该工作区生效。',
    'infoconfig.workspaces.features.title': '工作区特性',
    'infoconfig.workspaces.features.description':
      '每个工作区彼此独立，拥有自己的团队成员、角色、权限与计费。这样你可以在同一账号下管理多个项目或团队，同时保持数据与设置隔离。',
    'infoconfig.workspaces.serverChecks.title': '服务端权限校验',
    'infoconfig.workspaces.serverChecks.description':
      '本应用遵循 Clerk 推荐的多租户认证模式。服务端权限校验可确保用户只能访问当前激活组织下的资源。',
    'infoconfig.team.title': '团队管理',
    'infoconfig.team.overview.title': '概览',
    'infoconfig.team.overview.description':
      '团队管理页面可用于管理工作区团队，包括成员、角色、安全设置等。该页面通过 Clerk 的 OrganizationProfile 组件提供完整组织管理能力。',
    'infoconfig.team.overview.link': 'Clerk Organizations 文档',
    'infoconfig.team.members.title': '成员管理',
    'infoconfig.team.members.description':
      '你可以在此页面添加、移除和管理团队成员。通过邮箱邀请新成员、分配角色并控制访问级别。不同成员可基于角色拥有不同权限。',
    'infoconfig.team.roles.title': '角色与权限',
    'infoconfig.team.roles.description':
      '可在 Clerk Dashboard 的 Organizations 设置中配置默认角色和权限。角色定义了成员在工作区内可执行的操作，常见角色包括 admin、member 以及自定义角色。',
    'infoconfig.team.roles.link': 'Clerk Organizations 文档',
    'infoconfig.team.security.title': '安全设置',
    'infoconfig.team.security.description':
      '管理工作区安全配置，包括认证要求、会话管理和访问控制，帮助保护组织数据与资源。',
    'infoconfig.team.settings.title': '组织设置',
    'infoconfig.team.settings.description':
      '配置组织通用设置，如名称、Logo 与其他工作区偏好。这些设置会作用于整个工作区并影响所有成员。',
    'infoconfig.team.rbac.title': '导航 RBAC 系统',
    'infoconfig.team.rbac.description':
      '应用包含完整的客户端导航过滤系统，使用 `useNav` hook。支持 `requireOrg`、`permission` 与 `role` 校验，实现即时访问控制。导航项在 `src/config/nav-config.ts` 中通过 `access` 属性配置。',
    'infoconfig.billing.title': '计费与套餐',
    'infoconfig.billing.overview.title': '概览',
    'infoconfig.billing.overview.description':
      '计费页面用于管理组织订阅与用量限制。套餐和订阅通过 Clerk Billing for B2B 管理，提供组织级订阅管理与 Stripe 支付集成。',
    'infoconfig.billing.overview.link': 'Clerk Billing 文档',
    'infoconfig.billing.plans.title': '可用套餐',
    'infoconfig.billing.plans.description':
      '可通过价格表查看并订阅套餐。套餐在 Clerk Dashboard 中创建和管理。将套餐设置为“Publicly available”后才会显示在价格表。常见套餐包含 free、pro、team。',
    'infoconfig.billing.plans.link': 'Clerk Dashboard - Plans',
    'infoconfig.billing.features.title': '套餐功能',
    'infoconfig.billing.features.description':
      '每个套餐可包含用于解锁应用能力的功能。功能在 Clerk Dashboard 中添加，代码中可通过 `has()` 的 `feature` 校验判断。',
    'infoconfig.billing.access.title': '访问控制',
    'infoconfig.billing.access.description':
      '套餐与功能在全应用中用于访问控制。服务端通过 `has()` 校验套餐或功能访问，客户端通过 `<Protect>` 组件按订阅状态条件渲染内容。',
    'infoconfig.billing.cost.title': '计费成本结构',
    'infoconfig.billing.cost.description':
      'Clerk Billing 每笔交易收取 0.7%，另加直接支付给 Stripe 的交易手续费。Clerk Billing 与 Stripe Billing 不同：套餐和价格在 Clerk Dashboard 管理，不会与现有 Stripe 产品自动同步。Clerk 仅使用 Stripe 处理支付。',
    'infoconfig.billing.setup.title': '接入要求',
    'infoconfig.billing.setup.description':
      '要启用计费，请在 Clerk Dashboard 的 Billing Settings 中开启 billing。可选择 Clerk 开发网关（测试）或自有 Stripe 账户（生产）。注意：用于开发创建的 Stripe 账户不能直接用于生产。',
    'infoconfig.billing.setup.link': 'Billing Settings',
    'infoconfig.billing.beta.title': 'Beta 状态',
    'infoconfig.billing.beta.description':
      'Billing 当前处于 Beta 阶段，相关 API 仍属实验性，可能出现破坏性变更。为降低影响，建议固定 SDK 与 `clerk-js` 版本。'
  }
};
