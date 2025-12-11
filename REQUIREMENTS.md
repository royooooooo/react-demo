# 个人任务管理系统 - 需求文档

## 项目概述

开发一个功能完整的个人任务管理系统（Task Management System），帮助用户管理日常任务。该系统将全面使用项目中的技术栈，作为学习和实践的平台。

## 功能需求

### 1. 任务管理核心功能

#### 1.1 任务列表页面（主页）

- **路由**: `/` 或 `/tasks`
- **功能**:
  - 展示所有任务列表
  - 支持按状态筛选（全部/待办/进行中/已完成）
  - 支持按优先级筛选（全部/高/中/低）
  - 支持搜索任务（按标题和描述）
  - 支持排序（按创建时间/截止日期/优先级）
  - 显示任务统计信息（总数、待办数、已完成数）
  - 响应式设计，适配移动端和桌面端

#### 1.2 任务创建页面

- **路由**: `/tasks/new`
- **功能**:
  - 使用 React Hook Form 管理表单状态
  - 使用 Zod 进行表单验证
  - 表单字段：
    - 任务标题（必填，2-100字符）
    - 任务描述（可选，最多500字符）
    - 优先级（必选：高/中/低）
    - 截止日期（可选，使用日期选择器）
    - 任务状态（默认：待办）
  - 表单提交后跳转到任务列表
  - 显示表单验证错误信息

#### 1.3 任务编辑页面

- **路由**: `/tasks/:id/edit`
- **功能**:
  - 加载现有任务数据
  - 使用与创建页面相同的表单组件
  - 支持更新任务信息
  - 支持删除任务（带确认对话框）

#### 1.4 任务详情页面

- **路由**: `/tasks/:id`
- **功能**:
  - 展示任务完整信息
  - 显示任务创建时间和最后更新时间
  - 显示截止日期倒计时（使用 DayJS）
  - 支持快速修改任务状态
  - 支持快速编辑和删除操作

### 2. 数据管理

#### 2.1 React Query 集成

- 使用 `useQuery` 获取任务列表
- 使用 `useMutation` 处理任务创建、更新、删除
- 实现乐观更新（Optimistic Updates）
- 配置查询缓存和失效策略
- 实现加载状态和错误处理

#### 2.2 数据存储

- 使用 localStorage 作为数据持久化方案（模拟后端）
- 创建数据访问层（API 层）封装数据操作
- 实现数据同步和缓存管理

### 3. 全局状态管理（Zustand）

#### 3.1 用户偏好设置 Store

- 主题设置（浅色/深色模式）
- 列表视图偏好（列表/卡片视图）
- 默认筛选条件
- 用户设置持久化

#### 3.2 UI 状态 Store（可选）

- 侧边栏展开/收起状态
- 通知消息队列
- 全局加载状态

### 4. UI 组件（Shadcn UI）

需要创建或使用以下 UI 组件：

- **Button** - 各种操作按钮
- **Card** - 任务卡片展示
- **Dialog** - 确认对话框、任务详情弹窗
- **Form** - 表单组件（与 React Hook Form 集成）
- **Input** - 文本输入框
- **Textarea** - 多行文本输入
- **Select** - 下拉选择器（优先级、状态）
- **DatePicker** - 日期选择器（截止日期）
- **Badge** - 状态和优先级标签
- **Tabs** - 筛选标签页
- **Toast** - 操作成功/失败提示
- **Skeleton** - 加载占位符

### 5. 日期时间处理（DayJS）

- 格式化任务创建时间和更新时间
- 计算截止日期倒计时
- 显示相对时间（如"2天前"、"明天"）
- 日期比较和验证
- 时区处理（可选）

### 6. 路由管理（React Router）

- 配置路由结构：
  - `/` - 任务列表（主页）
  - `/tasks` - 任务列表
  - `/tasks/new` - 创建任务
  - `/tasks/:id` - 任务详情
  - `/tasks/:id/edit` - 编辑任务
  - `/settings` - 设置页面（可选）
- 实现路由守卫（可选）
- 实现 404 页面
- 实现页面过渡动画（可选）

### 7. 样式设计（Tailwind CSS）

- 使用 Tailwind CSS 实现响应式布局
- 实现深色/浅色主题切换
- 使用 Tailwind 动画实现交互效果
- 确保移动端和桌面端的良好体验
- 使用 Tailwind 工具类实现组件样式

## 技术栈覆盖清单

### ✅ React + TypeScript

- 所有组件使用 TypeScript 编写
- 定义完整的类型接口
- 使用 React Hooks（useState, useEffect, useCallback, useMemo 等）

### ✅ React Router

- 多页面路由配置
- 动态路由参数
- 路由导航和跳转

### ✅ React Query

- 数据获取和缓存
- 数据变更操作（增删改）
- 查询状态管理（loading, error, success）

### ✅ Zustand

- 全局状态管理
- 状态持久化
- Store 类型定义

### ✅ React Hook Form + Zod

- 表单状态管理
- 表单验证
- 错误处理和显示

### ✅ DayJS

- 日期格式化
- 日期计算
- 相对时间显示

### ✅ Shadcn UI

- 使用多个 UI 组件
- 组件定制和扩展
- 组件组合使用

### ✅ Tailwind CSS

- 响应式设计
- 主题定制
- 动画效果

### ✅ Jest（单元测试）

- 组件单元测试
- 工具函数测试
- Store 测试
- 表单验证测试

### ✅ Playwright（E2E 测试）

- 任务创建流程测试
- 任务编辑流程测试
- 任务筛选和搜索测试
- 路由导航测试

### ✅ Storybook（组件文档）

- 为关键组件创建 Story
- 展示组件不同状态
- 组件使用示例

## 数据结构设计

### Task 接口

```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'in-progress' | 'completed';
  dueDate?: string; // ISO 8601 格式
  createdAt: string;
  updatedAt: string;
}
```

### UserPreferences 接口

```typescript
interface UserPreferences {
  theme: 'light' | 'dark';
  viewMode: 'list' | 'card';
  defaultFilter: {
    status?: Task['status'];
    priority?: Task['priority'];
  };
}
```

## 页面结构

```
/ (主页 - 任务列表)
├── 顶部导航栏
│   ├── Logo/标题
│   ├── 搜索框
│   └── 设置按钮
├── 筛选栏
│   ├── 状态筛选（Tabs）
│   ├── 优先级筛选（Select）
│   └── 排序选择（Select）
├── 任务列表
│   └── 任务卡片/列表项
└── 底部操作栏
    └── 新建任务按钮（FAB）

/tasks/new (创建任务)
├── 页面标题
├── 任务表单
│   ├── 标题输入
│   ├── 描述输入
│   ├── 优先级选择
│   ├── 截止日期选择
│   └── 提交/取消按钮
└── 返回按钮

/tasks/:id (任务详情)
├── 返回按钮
├── 任务信息卡片
│   ├── 标题和状态
│   ├── 优先级标签
│   ├── 描述
│   ├── 日期信息
│   └── 操作按钮（编辑/删除）
└── 快速操作栏

/tasks/:id/edit (编辑任务)
└── 与创建页面相同的表单结构
```

## 开发优先级

### Phase 1: 核心功能（必须）

1. 任务数据模型和类型定义
2. 数据访问层（localStorage API）
3. React Query 集成
4. 任务列表页面
5. 任务创建页面（表单 + 验证）
6. 任务编辑和删除功能

### Phase 2: 增强功能（重要）

1. 任务详情页面
2. 筛选和搜索功能
3. 排序功能
4. Zustand Store 实现
5. 主题切换功能

### Phase 3: 优化和测试（完善）

1. 单元测试编写
2. E2E 测试编写
3. Storybook 文档
4. 性能优化
5. 响应式设计完善

## 验收标准

### 功能验收

- [ ] 可以创建、查看、编辑、删除任务
- [ ] 表单验证正常工作
- [ ] 筛选和搜索功能正常
- [ ] 数据持久化正常（刷新页面数据不丢失）
- [ ] 路由导航正常
- [ ] 主题切换正常

### 技术验收

- [ ] 所有技术栈都有实际使用
- [ ] TypeScript 类型定义完整
- [ ] 代码通过 ESLint 检查
- [ ] 单元测试覆盖率 > 70%
- [ ] E2E 测试覆盖主要流程
- [ ] Storybook 包含关键组件文档

### UI/UX 验收

- [ ] 界面美观、现代化
- [ ] 响应式设计良好
- [ ] 交互流畅
- [ ] 错误提示清晰
- [ ] 加载状态有反馈

## 注意事项

1. **数据持久化**: 使用 localStorage 模拟后端，注意数据格式和错误处理
2. **性能优化**: 合理使用 React.memo、useMemo、useCallback
3. **错误处理**: 所有异步操作都要有错误处理
4. **可访问性**: 注意键盘导航和屏幕阅读器支持
5. **代码质量**: 遵循项目编码规范，保持代码整洁

## 参考资料

- [React 官方文档](https://react.dev/)
- [React Router 文档](https://reactrouter.com/)
- [TanStack Query 文档](https://tanstack.com/query)
- [Zustand 文档](https://zustand-demo.pmnd.rs/)
- [React Hook Form 文档](https://react-hook-form.com/)
- [Zod 文档](https://zod.dev/)
- [DayJS 文档](https://day.js.org/)
- [Shadcn UI 文档](https://ui.shadcn.com/)
- [Tailwind CSS 文档](https://tailwindcss.com/)

---

**文档版本**: v1.0  
**创建日期**: 2024  
**最后更新**: 2024
