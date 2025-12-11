# React Demo

基于特定需求的 React + TypeScript 项目。

## 技术栈

- **ReactJS** (TypeScript)
- **Shadcn UI** - UI 组件库
- **React Query** - 数据/状态管理
- **Tailwind CSS** - CSS 框架
- **Zustand** - 全局状态管理
- **DayJS** - 日期/时间处理
- **React Hook Form** - 表单处理
- **React Router** - 路由管理
- **Zod** - 数据验证
- **Jest** - 单元测试
- **Playwright** - E2E 测试
- **Storybook** - 组件文档

## 开始使用

### 前置要求

- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
pnpm run dev
```

### 构建

```bash
pnpm run build
```

### 测试

```bash
# 单元测试
pnpm test

# E2E 测试
pnpm run test:e2e

# 测试覆盖率
pnpm run test:coverage
```

### Storybook

```bash
# 启动 Storybook
pnpm run storybook

# 构建 Storybook
pnpm run build-storybook
```

## 项目结构

``` text
src/
  ├── components/     # 组件
  │   └── ui/        # Shadcn UI 组件
  ├── pages/         # 页面
  ├── stores/        # Zustand 状态管理
  ├── lib/           # 工具函数
  └── test/          # 测试配置
```

## 许可证

MIT
