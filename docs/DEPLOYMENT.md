# 部署指南

本文档描述如何将 Website for Everyone 部署到各种平台。

## 构建生产版本

```bash
# 安装依赖
pnpm install

# 构建生产版本
pnpm build

# 输出在 dist/ 目录
```

## 部署选项

### 1. Vercel (推荐)

Vercel 是最简单的部署选项，自动支持 React Router。

#### 使用 Vercel CLI

```bash
# 安装 Vercel CLI
pnpm i -g vercel

# 登录
vercel login

# 部署
vercel

# 生产部署
vercel --prod
```

#### 使用 Git 集成

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [vercel.com](https://vercel.com) 导入项目
3. Vercel 自动检测 Vite 项目并配置构建设置
4. 每次推送自动部署

### 2. Netlify

```bash
# 安装 Netlify CLI
pnpm i -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod --dir=dist
```

或通过 Git 集成自动部署。

### 3. 静态文件托管

构建后的 `dist/` 目录可以部署到任何静态文件服务器：

- **Nginx/Apache**: 直接复制 dist/ 内容
- **GitHub Pages**: 使用 `gh-pages` 或 GitHub Actions
- **Cloudflare Pages**: 连接 Git 仓库自动部署
- **云存储**: AWS S3、阿里云 OSS 等

#### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/website-for-everyone/dist;
    index index.html;

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 4. Docker

```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# 构建镜像
docker build -t website-for-everyone .

# 运行容器
docker run -p 80:80 website-for-everyone
```

## 环境变量

当前项目不需要环境变量。如需添加：

1. 创建 `.env.local` 用于本地开发
2. 在部署平台配置生产环境变量

## CI/CD 建议

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      # 添加部署步骤
```

## 检查清单

部署前确认：

- [ ] 构建成功 (`pnpm build`)
- [ ] 无 TypeScript 错误 (`pnpm lint`)
- [ ] 测试响应式布局
- [ ] 测试键盘导航
- [ ] 测试深色模式
- [ ] 检查页面加载性能
