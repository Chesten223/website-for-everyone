# 开发指南

## 项目概述

Website for Everyone 是一个帮助开发者、设计师和内容创作者理解和实施网站无障碍访问的开放平台。

## 技术栈

| 层级 | 技术 | 版本 |
|-----|------|-----|
| 框架 | React | 19.x |
| 语言 | TypeScript | 5.x |
| 构建 | Vite | 8.x |
| 样式 | Tailwind CSS | 4.x |
| 路由 | React Router | 7.x |

## 项目结构

```
website-for-everyone/
├── src/
│   ├── components/          # 可复用组件
│   │   ├── layout/          # 布局组件 (Header, Footer, Layout)
│   │   └── ui/              # UI 组件 (Button, Card)
│   ├── pages/               # 页面组件
│   │   ├── HomePage         # 首页
│   │   ├── GuidePage        # 基础指南
│   │   ├── ChecklistPage    # 检查清单
│   │   ├── ToolsPage        # 工具箱
│   │   └── ResourcesPage    # 资源库
│   ├── hooks/               # 自定义 Hooks (待添加)
│   ├── utils/               # 工具函数 (待添加)
│   ├── types/               # TypeScript 类型定义 (待添加)
│   ├── styles/              # 全局样式
│   ├── App.tsx              # 根组件
│   └── main.tsx             # 入口文件
├── public/                  # 静态资源
├── docs/                    # 项目文档
└── dist/                    # 构建输出 (gitignored)
```

## 开发命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview

# 代码检查
pnpm lint
```

## 添加新页面

1. 在 `src/pages/` 创建新组件
2. 在 `src/pages/index.ts` 导出
3. 在 `src/App.tsx` 添加路由
4. 在 Header 导航添加链接

示例：

```tsx
// src/pages/NewPage.tsx
export function NewPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <h1>新页面</h1>
        {/* 内容 */}
      </div>
    </div>
  );
}
```

```tsx
// src/App.tsx
import { NewPage } from '@/pages';

// 在 Routes 中添加
<Route path="new" element={<NewPage />} />
```

## 样式约定

### 使用 CSS 变量

项目使用 CSS 变量实现主题一致性：

```css
/* 颜色 */
var(--color-primary)      /* 主色调 */
var(--color-text)         /* 文本颜色 */
var(--color-text-muted)   /* 次要文本 */
var(--color-bg)           /* 背景色 */
var(--color-bg-alt)       /* 交替背景 */
var(--color-border)       /* 边框色 */
```

### Tailwind + CSS 变量结合

```tsx
<div className="rounded-lg p-6 border" style={{ borderColor: 'var(--color-border)' }}>
  <h3 style={{ color: 'var(--color-text)' }}>标题</h3>
  <p style={{ color: 'var(--color-text-muted)' }}>描述</p>
</div>
```

## 无障碍开发规范

本项目必须遵循自身推广的无障碍最佳实践：

1. **语义化 HTML** — 使用正确的标签
2. **键盘可访问** — 所有交互元素可通过 Tab 访问
3. **ARIA 标签** — 必要时添加
4. **颜色对比度** — 文本对比度 ≥ 4.5:1
5. **焦点指示** — 明显的 focus 样式
6. **替代文本** — 所有图片有 alt

### 测试清单

- [ ] 使用 Tab 键可以导航所有交互元素
- [ ] 屏幕阅读器可以读取页面内容
- [ ] 颜色对比度足够
- [ ] 缩放 200% 页面仍然可用
- [ ] 仅使用键盘可以完成所有操作

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

### 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 组件使用函数式组件 + Hooks
- 样式使用 Tailwind + CSS 变量
