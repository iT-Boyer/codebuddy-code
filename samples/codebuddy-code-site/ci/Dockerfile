# 使用官方 Node.js 22 Alpine 镜像作为基础镜像（更小更快）
FROM node:22.19.0-bookworm-slim AS base

# 设置工作目录为项目根目录
WORKDIR /workspace

# 复制根目录的 package.json 和 yarn.lock
COPY apps/web/cli/package.json apps/web/cli/yarn.lock apps/web/cli/.npmrc ./

# ================================
# 依赖安装阶段
# ================================
FROM base AS deps

COPY apps/web/cli/ ./apps/web/cli/
COPY apps/web/cli/.npmrc ./apps/web/cli/

RUN yarn config get registry
# 安装依赖（跳过 postinstall 脚本）
RUN yarn --frozen-lockfile --ignore-scripts

# ================================
# 构建阶段
# ================================
FROM base AS builder

# 复制依赖
COPY --from=deps /workspace/node_modules ./node_modules

# 复制所有源代码
COPY ./apps/web/cli ./apps/web/cli

# 设置环境变量
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# 切换到 CLI 应用目录
WORKDIR /workspace/apps/web/cli

# 构建应用
RUN yarn build

# ================================
# 运行阶段
# ================================
FROM node:22.19.0-bookworm-slim AS runner

# 安装运行时必要的依赖
# RUN apk add --no-cache ca-certificates
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*

# 创建非 root 用户（但不切换到该用户）
# 合并 RUN 命令
RUN groupadd -g 1001 nodejs && \
    useradd -r -u 1001 -g nodejs nextjs

# 设置工作目录
WORKDIR /app

# 设置环境变量
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_ENABLE_ANALYTICS=false
ENV NEXT_PUBLIC_API_BASE_URL=/cli

# 复制构建产物
COPY --from=builder /workspace/apps/web/cli/public ./public
COPY --from=builder /workspace/apps/web/cli/.next/standalone ./
COPY --from=builder /workspace/apps/web/cli/.next/static ./.next/static

# 修改文件所有权为 nextjs 用户，但保持 root 权限运行以绑定 80 端口
RUN chown -R nextjs:nodejs /app

# 暴露端口 80
EXPOSE 80

# 设置环境变量
ENV PORT=80
ENV HOSTNAME="0.0.0.0"

# 启动应用
CMD ["node", "server.js"]
