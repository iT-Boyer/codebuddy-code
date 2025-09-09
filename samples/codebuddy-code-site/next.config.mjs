// const isProd = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 🐳 Docker 部署配置
  output: 'standalone',
  basePath: '/cli',
  // assetPrefix: isProd ? 'http://localhost:3001/' : '',

  // 🏗️ 构建时静态资源生成配置
  experimental: {
    // 支持构建时内容预处理
    outputFileTracingIncludes: {
      '/': ['./content/**/*', './assets/**/*', './public/static-content/**/*']
    }
  },

  // 📊 静态资源优化
  images: {
    domains: ['localhost'],
    unoptimized: process.env.NODE_ENV === 'development'
  }
};

export default nextConfig;
