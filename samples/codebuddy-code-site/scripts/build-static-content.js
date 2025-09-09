#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')

/**
 * 🏗️ 构建时静态内容生成器
 * 
 * 功能：
 * 1. 读取 markdown 文件并解析 frontmatter
 * 2. 处理外部引用的演示文件和终端内容
 * 3. 生成静态 JSON 文件供生产环境使用
 * 4. 支持多语言内容构建
 */

console.log('🏗️  开始构建静态内容资源...')

// 配置
const CONFIG = {
  contentDir: './content',
  assetsDir: './assets',
  publicDir: './public',
  outputDir: './public/static-content',
  languages: ['en', 'zh'],
  pages: ['whatsnew']
}

// 确保输出目录存在
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
    console.log(`📁 创建目录: ${dir}`)
  }
}

// 读取文本文件
function loadTextFile(filePath) {
  try {
    const fullPath = path.resolve(filePath)
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf-8')
      console.log(`📄 读取文件: ${filePath} (${content.length} 字符)`)
      return content
    }
  } catch (error) {
    console.warn(`⚠️  读取文件失败 ${filePath}:`, error.message)
  }
  return ''
}

// 解析 markdown 文件
function parseMarkdownFile(filePath) {
  try {
    const content = loadTextFile(filePath)
    if (!content) return null

    const { data } = matter(content)
    console.log(`📝 解析 markdown: ${filePath}`, data.type || 'unknown type')
    return data
  } catch (error) {
    console.warn(`⚠️  解析 markdown 失败 ${filePath}:`, error.message)
    return null
  }
}

// 验证文件是否存在
function validateFileExists(filePath, description) {
  try {
    const fullPath = path.resolve(filePath)
    if (fs.existsSync(fullPath)) {
      console.log(`✅ 验证通过: ${description} - ${filePath}`)
      return true
    } else {
      console.error(`❌ 文件不存在: ${description} - ${filePath}`)
      return false
    }
  } catch (error) {
    console.error(`❌ 验证失败: ${description} - ${filePath}:`, error.message)
    return false
  }
}

// 处理外部引用（增强版本）
function processExternalReferences(item, sourceFile = '') {
  const missingFiles = []

  if (item.examples && Array.isArray(item.examples)) {
    for (const example of item.examples) {
      console.log(`🔍 处理示例: ${example.id || 'unknown'} (来源: ${sourceFile})`)

      // 处理终端示例内容
      if (example.terminalExample) {
        // 移除路径中的 assets/ 前缀，因为 CONFIG.assetsDir 已经包含了
        const cleanPath = example.terminalExample.replace(/^assets\//, '')
        const terminalPath = path.join(CONFIG.assetsDir, cleanPath)

        if (validateFileExists(terminalPath, `终端示例 [${example.id}]`)) {
          const terminalContent = loadTextFile(terminalPath)
          if (terminalContent) {
            example.terminalContent = terminalContent
            console.log(`🖥️  加载终端内容: ${example.terminalExample} (${terminalContent.length} 字符)`)
          }
        } else {
          missingFiles.push({
            type: 'terminal',
            path: example.terminalExample,
            exampleId: example.id,
            sourceFile: sourceFile
          })
        }
      }

      // 处理演示内容 (支持两种字段名)
      const contentField = example.contentData || example.content
      if (contentField) {
        // 移除路径中的 assets/ 前缀，因为 CONFIG.assetsDir 已经包含了
        const cleanContentPath = contentField.replace(/^assets\//, '')
        const demoPath = path.join(CONFIG.assetsDir, cleanContentPath)

        // 优先尝试内联版本
        const inlinePath = demoPath.replace(/\.html$/, '-inline.html')
        let finalPath = demoPath

        if (fs.existsSync(inlinePath)) {
          finalPath = inlinePath
          console.log(`📦 使用内联版本: ${path.basename(inlinePath)}`)
        }

        if (validateFileExists(finalPath, `演示内容 [${example.id}]`)) {
          const demoContent = loadTextFile(finalPath)
          if (demoContent) {
            example.contentData = demoContent
            console.log(`🎮 加载演示内容: ${path.basename(finalPath)} (${demoContent.length} 字符)`)
          }
        } else {
          missingFiles.push({
            type: 'demo',
            path: contentField,
            exampleId: example.id,
            sourceFile: sourceFile
          })
        }

        // 清理旧的字段名
        if (example.content && example.contentData) {
          delete example.content
        }
      }
    }
  }

  return missingFiles
}

// 为特定语言和页面加载内容（增强版本）
function loadContentForLanguage(language, page) {
  const contentItems = []
  const allMissingFiles = []

  // 内容文件映射
  const contentFiles = [
    { num: '01', name: 'hero' },
    { num: '02', name: 'codebuddy-md' },
    { num: '03', name: 'features' },
    { num: '04', name: 'capabilities' }
  ]

  console.log(`🌐 加载内容: ${language}/${page}`)

  for (const file of contentFiles) {
    const fileName = `${file.num}-${file.name}.md`
    const filePath = path.join(CONFIG.contentDir, language, page, fileName)

    console.log(`📋 处理文件: ${filePath}`)

    // 验证内容文件是否存在
    if (!validateFileExists(filePath, `内容文件 [${fileName}]`)) {
      console.warn(`❌ 跳过缺失的内容文件: ${fileName}`)
      continue
    }

    const data = parseMarkdownFile(filePath)
    if (data) {
      // 处理外部引用并收集缺失文件
      const missingFiles = processExternalReferences(data, fileName)
      allMissingFiles.push(...missingFiles)

      contentItems.push(data)
      console.log(`✅ 成功加载: ${fileName} (类型: ${data.type})`)
    } else {
      console.warn(`❌ 解析失败: ${fileName}`)
    }
  }

  // 报告缺失文件
  if (allMissingFiles.length > 0) {
    console.log('\n⚠️  发现缺失的资源文件:')
    allMissingFiles.forEach(missing => {
      console.log(`   ${missing.type}: ${missing.path} (示例: ${missing.exampleId}, 来源: ${missing.sourceFile})`)
    })
    console.log(`\n💡 提示: 请创建这些文件或检查路径是否正确`)
  }

  console.log(`📦 ${language}/${page} 加载了 ${contentItems.length} 个内容项`)
  return contentItems
}

// 构建所有静态内容（增强版本）
function buildStaticContent() {
  ensureDir(CONFIG.outputDir)

  const staticContent = {}
  const buildErrors = []
  const buildWarnings = []
  let totalProcessedFiles = 0
  let totalMissingFiles = 0

  console.log('\n🔍 开始内容验证和构建...')

  for (const language of CONFIG.languages) {
    staticContent[language] = {}

    for (const page of CONFIG.pages) {
      try {
        const content = loadContentForLanguage(language, page)
        staticContent[language][page] = content
        totalProcessedFiles += content.length

        // 验证内容完整性
        const validation = validateContentIntegrity(content, language, page)
        if (validation.errors.length > 0) {
          buildErrors.push(...validation.errors)
        }
        if (validation.warnings.length > 0) {
          buildWarnings.push(...validation.warnings)
        }

        // 为每个语言/页面组合创建单独的文件
        const outputFile = path.join(CONFIG.outputDir, `${language}-${page}.json`)
        fs.writeFileSync(outputFile, JSON.stringify(content, null, 2))
        console.log(`💾 保存: ${outputFile}`)

      } catch (error) {
        const errorMsg = `构建失败 ${language}/${page}: ${error.message}`
        buildErrors.push(errorMsg)
        console.error(`❌ ${errorMsg}`)
        staticContent[language][page] = []
      }
    }
  }

  // 创建完整的静态内容文件
  const mainOutputFile = path.join(CONFIG.outputDir, 'content.json')
  fs.writeFileSync(mainOutputFile, JSON.stringify(staticContent, null, 2))
  console.log(`💾 保存主文件: ${mainOutputFile}`)

  // 创建增强的元数据文件
  const metadata = {
    buildTime: new Date().toISOString(),
    languages: CONFIG.languages,
    pages: CONFIG.pages,
    totalItems: Object.values(staticContent).reduce((acc, lang) =>
      acc + Object.values(lang).reduce((acc2, page) => acc2 + page.length, 0), 0),
    buildStats: {
      processedFiles: totalProcessedFiles,
      missingFiles: totalMissingFiles,
      errors: buildErrors.length,
      warnings: buildWarnings.length
    },
    validation: {
      errors: buildErrors,
      warnings: buildWarnings
    }
  }

  const metadataFile = path.join(CONFIG.outputDir, 'metadata.json')
  fs.writeFileSync(metadataFile, JSON.stringify(metadata, null, 2))
  console.log(`📊 保存元数据: ${metadataFile}`)

  return { staticContent, metadata, buildErrors, buildWarnings }
}

// 验证内容完整性
function validateContentIntegrity(content, language, page) {
  const errors = []
  const warnings = []

  content.forEach((item, index) => {
    // 验证必需字段
    if (!item.type) {
      errors.push(`${language}/${page}[${index}]: 缺少 type 字段`)
    }
    if (!item.title) {
      errors.push(`${language}/${page}[${index}]: 缺少 title 字段`)
    }
    if (!item.description) {
      warnings.push(`${language}/${page}[${index}]: 缺少 description 字段`)
    }

    // 验证示例完整性
    if (item.examples && Array.isArray(item.examples)) {
      item.examples.forEach((example, exIndex) => {
        if (!example.id) {
          warnings.push(`${language}/${page}[${index}].examples[${exIndex}]: 缺少 id 字段`)
        }
        if (example.terminalExample && !example.terminalContent) {
          warnings.push(`${language}/${page}[${index}].examples[${exIndex}]: 终端内容未加载`)
        }
        if ((example.contentData || example.content) && !example.contentData) {
          warnings.push(`${language}/${page}[${index}].examples[${exIndex}]: 演示内容未加载`)
        }
      })
    }
  })

  return { errors, warnings }
}

// 主执行函数（增强版本）
function main() {
  try {
    const startTime = Date.now()

    const { staticContent, metadata, buildErrors, buildWarnings } = buildStaticContent()

    const endTime = Date.now()
    const duration = endTime - startTime

    // 构建结果报告
    console.log('\n' + '='.repeat(50))
    if (buildErrors.length === 0) {
      console.log('🎉 构建成功完成！')
    } else {
      console.log('⚠️  构建完成，但有错误')
    }
    console.log('='.repeat(50))

    console.log(`⏱️  构建耗时: ${duration}ms`)
    console.log(`📊 构建统计:`)
    console.log(`   - 支持语言: ${metadata.languages.length} (${metadata.languages.join(', ')})`)
    console.log(`   - 处理页面: ${metadata.pages.length} (${metadata.pages.join(', ')})`)
    console.log(`   - 内容项目: ${metadata.totalItems}`)
    console.log(`   - 处理文件: ${metadata.buildStats.processedFiles}`)

    // 错误和警告报告
    if (buildErrors.length > 0) {
      console.log(`\n❌ 错误 (${buildErrors.length})：`)
      buildErrors.forEach(error => console.log(`   ${error}`))
    }

    if (buildWarnings.length > 0) {
      console.log(`\n⚠️  警告 (${buildWarnings.length})：`)
      buildWarnings.forEach(warning => console.log(`   ${warning}`))
    }

    // 文件输出报告
    console.log(`\n📁 生成文件:`)
    console.log(`   - 主文件: public/static-content/content.json`)
    console.log(`   - 元数据: public/static-content/metadata.json`)
    for (const lang of metadata.languages) {
      for (const page of metadata.pages) {
        console.log(`   - 分文件: public/static-content/${lang}-${page}.json`)
      }
    }

    console.log(`\n🕐 构建时间: ${metadata.buildTime}`)

    // 构建质量评估
    const qualityScore = Math.max(0, 100 - (buildErrors.length * 10) - (buildWarnings.length * 2))
    const qualityEmoji = qualityScore >= 90 ? '🏆' : qualityScore >= 70 ? '✅' : qualityScore >= 50 ? '⚠️' : '❌'
    console.log(`\n${qualityEmoji} 构建质量评分: ${qualityScore}/100`)

    if (buildErrors.length > 0) {
      console.log('\n💡 提示: 请修复上述错误以确保最佳性能')
      process.exit(1)
    }

    return true
  } catch (error) {
    console.error('\n❌ 构建过程中发生严重错误:', error.message)
    console.error('📍 错误堆栈:', error.stack)
    process.exit(1)
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  main()
}

module.exports = { buildStaticContent, loadContentForLanguage }
