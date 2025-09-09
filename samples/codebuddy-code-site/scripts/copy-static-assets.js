#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * 复制静态资源到 dist 目录
 * 将 .next/static 复制到 dist/_next/static
 */
function copyStaticToDist() {
    const projectRoot = process.cwd();
    const nextDir = path.join(projectRoot, '.next');
    const staticDir = path.join(nextDir, 'static');
    const distDir = path.join(projectRoot, 'dist');
    const distNextStaticDir = path.join(distDir, '_next', 'static');

    // 检查源目录是否存在
    if (!fs.existsSync(staticDir)) {
        console.error('❌ Static 目录不存在，请先运行 next build');
        process.exit(1);
    }

    console.log('🔄 开始复制静态资源到 dist 目录...');

    try {
        // 确保 dist/_next 目录存在
        if (!fs.existsSync(path.join(distDir, '_next'))) {
            fs.mkdirSync(path.join(distDir, '_next'), { recursive: true });
        }

        // 删除旧的静态文件（如果存在）
        if (fs.existsSync(distNextStaticDir)) {
            fs.rmSync(distNextStaticDir, { recursive: true, force: true });
        }

        // 复制静态文件到 dist/_next/static
        copyRecursive(staticDir, distNextStaticDir);
        console.log('✅ 已复制 .next/static 到 dist/_next/static 目录');

    } catch (error) {
        console.error('❌ 复制静态资源到 dist 目录时出错:', error.message);
        process.exit(1);
    }
}

/**
 * 复制静态资源到 standalone 目录
 * 解决 Next.js standalone 模式下静态资源缺失的问题
 */
function copyStaticAssets() {
    const projectRoot = process.cwd();
    const nextDir = path.join(projectRoot, '.next');
    const standaloneDir = path.join(nextDir, 'standalone');
    const staticDir = path.join(nextDir, 'static');
    const publicDir = path.join(projectRoot, 'public');

    // 检查必要目录是否存在
    if (!fs.existsSync(standaloneDir)) {
        console.error('❌ Standalone 目录不存在，请先运行 next build');
        process.exit(1);
    }

    if (!fs.existsSync(staticDir)) {
        console.error('❌ Static 目录不存在，请先运行 next build');
        process.exit(1);
    }

    console.log('🔄 开始复制静态资源...');

    try {
        // 1. 复制 .next/static 到 .next/standalone/.next/static
        const targetStaticDir = path.join(standaloneDir, '.next', 'static');

        // 确保目标目录存在
        if (!fs.existsSync(path.join(standaloneDir, '.next'))) {
            fs.mkdirSync(path.join(standaloneDir, '.next'), { recursive: true });
        }

        // 删除旧的静态文件（如果存在）
        if (fs.existsSync(targetStaticDir)) {
            fs.rmSync(targetStaticDir, { recursive: true, force: true });
        }

        // 复制静态文件
        copyRecursive(staticDir, targetStaticDir);
        console.log('✅ 已复制 .next/static 到 standalone 目录');

        // 2. 复制 public 目录内容到 .next/standalone/public
        if (fs.existsSync(publicDir)) {
            const targetPublicDir = path.join(standaloneDir, 'public');

            // 确保目标 public 目录存在
            if (!fs.existsSync(targetPublicDir)) {
                fs.mkdirSync(targetPublicDir, { recursive: true });
            }

            // 复制 public 目录内容
            const publicItems = fs.readdirSync(publicDir);
            publicItems.forEach(item => {
                const sourcePath = path.join(publicDir, item);
                const targetPath = path.join(targetPublicDir, item);

                if (fs.existsSync(targetPath)) {
                    fs.rmSync(targetPath, { recursive: true, force: true });
                }

                copyRecursive(sourcePath, targetPath);
            });

            console.log('✅ 已复制 public 目录到 standalone 目录');
        }

        console.log('🎉 静态资源复制完成！');
        console.log('💡 现在可以运行: cd .next/standalone && node server.js');

    } catch (error) {
        console.error('❌ 复制静态资源时出错:', error.message);
        process.exit(1);
    }
}

/**
 * 递归复制文件和目录
 */
function copyRecursive(src, dest) {
    const stat = fs.statSync(src);

    if (stat.isDirectory()) {
        // 创建目标目录
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }

        // 复制目录内容
        const items = fs.readdirSync(src);
        items.forEach(item => {
            copyRecursive(path.join(src, item), path.join(dest, item));
        });
    } else {
        // 复制文件
        fs.copyFileSync(src, dest);
    }
}

// 如果直接运行此脚本
if (require.main === module) {
    // 0. 首先复制 .next/static 到 dist/_next/static
    copyStaticToDist();
    copyStaticAssets();
}

module.exports = { copyStaticAssets, copyStaticToDist };
