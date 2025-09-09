#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

/**
 * 🔄 演示文件同步脚本
 * 
 * 问题: assets/ 和 public/assets/ 目录中的演示文件不一致
 * 解决: 分析差异并提供同步选项
 */

console.log('🔍 开始分析演示文件差异...')

const PATHS = {
  source: './assets',
  target: './public/assets'
}

// 分析文件差异
function analyzeFileDifferences() {
  const differences = []
  
  // 检查 demos 目录
  const sourceDemosDir = path.join(PATHS.source, 'demos')
  const targetDemosDir = path.join(PATHS.target, 'demos')
  
  if (!fs.existsSync(sourceDemosDir) || !fs.existsSync(targetDemosDir)) {
    console.log('⚠️ 某个目录不存在')
    return differences
  }
  
  const sourceDemos = fs.readdirSync(sourceDemosDir)
  const targetDemos = fs.readdirSync(targetDemosDir)
  
  // 检查每个演示目录
  for (const demo of sourceDemos) {
    const sourceDemo = path.join(sourceDemosDir, demo)
    const targetDemo = path.join(targetDemosDir, demo)
    
    if (!fs.statSync(sourceDemo).isDirectory()) continue
    
    console.log(`\n📁 检查演示: ${demo}`)
    
    if (!fs.existsSync(targetDemo)) {
      console.log(`❌ 目标目录不存在: ${targetDemo}`)
      differences.push({
        type: 'missing_target_dir',
        demo: demo,
        source: sourceDemo,
        target: targetDemo
      })
      continue
    }
    
    // 检查 index.html 文件
    const sourceFile = path.join(sourceDemo, 'index.html')
    const targetFile = path.join(targetDemo, 'index.html')
    
    if (fs.existsSync(sourceFile) && fs.existsSync(targetFile)) {
      const sourceContent = fs.readFileSync(sourceFile, 'utf-8')
      const targetContent = fs.readFileSync(targetFile, 'utf-8')
      
      if (sourceContent !== targetContent) {
        // 分析具体差异
        const sourceTitle = extractTitle(sourceContent)
        const targetTitle = extractTitle(targetContent)
        
        console.log(`🔄 文件不同:`)
        console.log(`   源文件: ${sourceTitle} (${sourceContent.length} 字符)`)
        console.log(`   目标文件: ${targetTitle} (${targetContent.length} 字符)`)
        
        differences.push({
          type: 'content_different',
          demo: demo,
          source: sourceFile,
          target: targetFile,
          sourceTitle: sourceTitle,
          targetTitle: targetTitle,
          sourceSize: sourceContent.length,
          targetSize: targetContent.length
        })
      } else {
        console.log(`✅ 文件相同`)
      }
    } else {
      console.log(`⚠️ 某个文件不存在`)
      differences.push({
        type: 'missing_file',
        demo: demo,
        source: sourceFile,
        target: targetFile,
        sourceExists: fs.existsSync(sourceFile),
        targetExists: fs.existsSync(targetFile)
      })
    }
  }
  
  return differences
}

// 提取HTML标题
function extractTitle(htmlContent) {
  const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/i)
  return titleMatch ? titleMatch[1] : 'Unknown Title'
}

// 显示同步选项
function showSyncOptions(differences) {
  console.log('\n' + '='.repeat(60))
  console.log('📋 发现的文件差异:')
  console.log('='.repeat(60))
  
  differences.forEach((diff, index) => {
    console.log(`\n${index + 1}. 📁 ${diff.demo}`)
    
    switch (diff.type) {
      case 'content_different':
        console.log(`   🔄 内容不同:`)
        console.log(`   - 源文件 (${diff.sourceSize} 字符): ${diff.sourceTitle}`)
        console.log(`   - 目标文件 (${diff.targetSize} 字符): ${diff.targetTitle}`)
        break
      case 'missing_target_dir':
        console.log(`   ❌ 目标目录缺失`)
        break
      case 'missing_file':
        console.log(`   ⚠️ 文件缺失:`)
        console.log(`   - 源文件存在: ${diff.sourceExists}`)
        console.log(`   - 目标文件存在: ${diff.targetExists}`)
        break
    }
  })
  
  console.log('\n' + '='.repeat(60))
  console.log('🎯 同步建议:')
  console.log('='.repeat(60))
  
  // 分析哪个版本更完整
  const sourceAnalysis = analyzeDemoQuality(PATHS.source)
  const targetAnalysis = analyzeDemoQuality(PATHS.target)
  
  console.log('\n📊 质量分析:')
  console.log(`   源目录 (${PATHS.source}):`)
  console.log(`   - 文件数: ${sourceAnalysis.fileCount}`)
  console.log(`   - 总大小: ${sourceAnalysis.totalSize} 字符`)
  console.log(`   - 功能完整性: ${sourceAnalysis.completeness}`)
  
  console.log(`   目标目录 (${PATHS.target}):`)
  console.log(`   - 文件数: ${targetAnalysis.fileCount}`)
  console.log(`   - 总大小: ${targetAnalysis.totalSize} 字符`)
  console.log(`   - 功能完整性: ${targetAnalysis.completeness}`)
  
  // 推荐同步方向
  if (sourceAnalysis.score > targetAnalysis.score) {
    console.log('\n🎯 建议: 使用源目录覆盖目标目录 (assets/ → public/assets/)')
    console.log('   原因: 源文件功能更完整，代码量更大')
  } else if (targetAnalysis.score > sourceAnalysis.score) {
    console.log('\n🎯 建议: 使用目标目录覆盖源目录 (public/assets/ → assets/)')
    console.log('   原因: 目标文件功能更完整')
  } else {
    console.log('\n🤔 建议: 手动检查差异，选择最佳版本')
  }
}

// 分析演示质量
function analyzeDemoQuality(baseDir) {
  let fileCount = 0
  let totalSize = 0
  let hasInteractivity = 0
  let hasWebGL = 0
  
  const demosDir = path.join(baseDir, 'demos')
  
  if (!fs.existsSync(demosDir)) {
    return { fileCount: 0, totalSize: 0, completeness: '0%', score: 0 }
  }
  
  const demos = fs.readdirSync(demosDir)
  
  for (const demo of demos) {
    const demoDir = path.join(demosDir, demo)
    if (!fs.statSync(demoDir).isDirectory()) continue
    
    const indexFile = path.join(demoDir, 'index.html')
    if (fs.existsSync(indexFile)) {
      fileCount++
      const content = fs.readFileSync(indexFile, 'utf-8')
      totalSize += content.length
      
      // 检查功能特性
      if (content.includes('addEventListener') || content.includes('onclick')) {
        hasInteractivity++
      }
      if (content.includes('WebGL') || content.includes('webgl') || content.includes('gl.')) {
        hasWebGL++
      }
    }
  }
  
  const completeness = fileCount > 0 ? `${Math.round((hasInteractivity / fileCount) * 100)}%` : '0%'
  const score = totalSize + (hasInteractivity * 1000) + (hasWebGL * 2000)
  
  return { fileCount, totalSize, completeness, score, hasInteractivity, hasWebGL }
}

// 执行同步操作
function syncFiles(direction) {
  console.log(`\n🔄 开始同步: ${direction}`)
  
  if (direction === 'source-to-target') {
    // assets/ → public/assets/
    copyDirectory(PATHS.source, PATHS.target)
  } else if (direction === 'target-to-source') {
    // public/assets/ → assets/
    copyDirectory(PATHS.target, PATHS.source)
  }
}

// 复制目录
function copyDirectory(source, target) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true })
  }
  
  const items = fs.readdirSync(source)
  
  for (const item of items) {
    const sourcePath = path.join(source, item)
    const targetPath = path.join(target, item)
    
    if (fs.statSync(sourcePath).isDirectory()) {
      copyDirectory(sourcePath, targetPath)
    } else {
      fs.copyFileSync(sourcePath, targetPath)
      console.log(`📄 复制: ${sourcePath} → ${targetPath}`)
    }
  }
}

// 主函数
function main() {
  const differences = analyzeFileDifferences()
  
  if (differences.length === 0) {
    console.log('\n✅ 所有文件都是同步的！')
    return
  }
  
  showSyncOptions(differences)
  
  console.log('\n🔧 要手动同步，请运行:')
  console.log('   node scripts/sync-demo-files.js --sync source-to-target')
  console.log('   node scripts/sync-demo-files.js --sync target-to-source')
}

// 处理命令行参数
if (process.argv.includes('--sync')) {
  const direction = process.argv[process.argv.indexOf('--sync') + 1]
  syncFiles(direction)
} else {
  main()
}
