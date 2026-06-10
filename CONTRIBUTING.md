# 贡献指南

感谢你对 Website for Everyone 的兴趣！我们欢迎所有形式的贡献。

## 如何贡献

### 报告问题

如果你发现了 bug 或有功能建议：

1. 搜索 [Issues](https://github.com/your-repo/website-for-everyone/issues) 确保问题未被报告
2. 创建新 Issue，包含：
   - 清晰的标题
   - 问题描述
   - 复现步骤（如果是 bug）
   - 期望行为
   - 截图（如果适用）

### 提交代码

1. **Fork 项目**
   ```bash
   git clone https://github.com/your-username/website-for-everyone.git
   cd website-for-everyone
   ```

2. **安装依赖**
   ```bash
   pnpm install
   ```

3. **创建分支**
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **进行更改**
   - 遵循项目的代码规范
   - 确保无障碍访问性
   - 添加必要的注释

5. **测试**
   ```bash
   pnpm lint    # 代码检查
   pnpm build   # 构建测试
   ```

6. **提交**
   ```bash
   git commit -m 'Add: 简短描述你的更改'
   ```

7. **推送并创建 PR**
   ```bash
   git push origin feature/amazing-feature
   ```

### 提交信息规范

使用清晰、描述性的提交信息：

- `Add: 新功能`
- `Fix: 修复 bug`
- `Update: 更新内容或样式`
- `Refactor: 代码重构`
- `Docs: 文档更新`

## 代码规范

### TypeScript

- 使用类型注解
- 避免使用 `any`
- 使用接口定义 props

### React

- 使用函数式组件
- 使用 Hooks
- 组件命名使用 PascalCase

### 无障碍

本项目关于无障碍访问，因此贡献的代码必须：

- 使用语义化 HTML
- 提供键盘访问支持
- 添加必要的 ARIA 属性
- 确保足够的颜色对比度
- 为图片提供替代文本

### 样式

- 优先使用 Tailwind CSS 类
- 使用项目的 CSS 变量
- 保持响应式设计

## 开发环境

详见 [DEVELOPMENT.md](./docs/DEVELOPMENT.md)

## 行为准则

- 尊重所有贡献者
- 接受建设性批评
- 关注对社区最有利的事情

## 许可证

通过贡献代码，你同意你的贡献将按照 MIT 许可证授权。
