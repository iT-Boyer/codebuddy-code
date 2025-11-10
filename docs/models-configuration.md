# models.json 配置指南

## 概述

`models.json` 是一个配置文件,用于自定义模型列表和控制模型下拉列表的显示。该配置支持两个级别:

- **用户级**: `~/.codebuddy/models.json` - 全局配置,适用于所有项目
- **项目级**: `<workspace>/.codebuddy/models.json` - 项目特定配置,优先级高于用户级

## 配置文件位置

### 用户级配置
```
~/.codebuddy/models.json
```

### 项目级配置
```
<project-root>/.codebuddy/models.json
```

## 配置优先级

配置合并优先级从高到低:
1. 环境变量配置 (最高优先级)
2. 项目级 models.json
3. 用户级 models.json
4. 内置默认配置

项目级配置会覆盖用户级配置中的相同模型定义。

## 配置结构

```json
{
  "models": [
    {
      "id": "model-id",
      "name": "Model Display Name",
      "provider": "provider-name",
      "apiKey": "API_KEY_ENV_VAR",
      "contextWindow": 200000,
      "maxOutput": 8192,
      "url": "https://api.example.com/v1",
      "additionalConfig": {
        // 额外的提供商特定配置
      }
    }
  ],
  "availableModels": ["model-id-1", "model-id-2"]
}
```

## 配置字段说明

### models
类型: `Array<ModelConfiguration>`

定义自定义模型列表。可以添加新模型或覆盖内置模型配置。

#### ModelConfiguration 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | string | ✓ | 模型唯一标识符 |
| `name` | string | ✓ | 模型显示名称 |
| `provider` | string | ✓ | 模型提供商 (如 anthropic, openai, google) |
| `apiKey` | string | - | API 密钥对应的环境变量名 |
| `contextWindow` | number | - | 上下文窗口大小 (tokens) |
| `maxOutput` | number | - | 最大输出长度 (tokens) |
| `url` | string | - | API 端点 URL |
| `additionalConfig` | object | - | 提供商特定的额外配置 |

### availableModels
类型: `Array<string>`

控制模型下拉列表中显示哪些模型。只有在此数组中列出的模型 ID 才会在 UI 中显示。

- 如果未配置或为空数组,则显示所有模型
- 配置后,只显示列出的模型 ID
- 可以同时包含内置模型和自定义模型的 ID

## 使用场景

### 1. 添加自定义模型

在用户级或项目级添加新的模型配置:

```json
{
  "models": [
    {
      "id": "my-custom-model",
      "name": "My Custom Model",
      "provider": "openai",
      "apiKey": "MY_CUSTOM_API_KEY",
      "contextWindow": 128000,
      "maxOutput": 4096,
      "url": "https://api.myservice.com/v1"
    }
  ]
}
```

### 2. 覆盖内置模型配置

修改内置模型的默认参数:

```json
{
  "models": [
    {
      "id": "claude-3-5-sonnet-20241022",
      "name": "Claude 3.5 Sonnet (Custom Endpoint)",
      "provider": "anthropic",
      "url": "https://my-proxy.example.com/anthropic",
      "apiKey": "MY_ANTHROPIC_KEY"
    }
  ]
}
```

### 3. 限制可用模型列表

只在下拉列表中显示特定模型:

```json
{
  "availableModels": [
    "claude-3-5-sonnet-20241022",
    "gpt-4-turbo",
    "my-custom-model"
  ]
}
```

### 4. 项目特定配置

为特定项目使用不同的模型或 API 端点:

**项目 A** (`.codebuddy/models.json`):
```json
{
  "models": [
    {
      "id": "project-a-model",
      "name": "Project A Model",
      "provider": "openai",
      "url": "https://project-a-api.example.com"
    }
  ],
  "availableModels": ["project-a-model", "claude-3-5-sonnet-20241022"]
}
```

## 热重载

配置文件支持热重载:
- 文件变更会被自动检测
- 使用 1 秒防抖延迟避免频繁重载
- 配置更新后会自动同步到应用

监听的文件:
- `~/.codebuddy/models.json` (用户级)
- `<workspace>/.codebuddy/models.json` (项目级)

## 标签系统

通过 `models.json` 添加的模型会自动标记 `custom` 标签,便于在 UI 中识别和过滤。

## 合并策略

配置使用 `SmartMerge` 策略:
- 相同 ID 的模型配置会被覆盖
- 不同 ID 的模型会被追加
- 项目级配置优先于用户级配置
- `availableModels` 过滤在所有合并完成后执行

## 示例配置

### 完整示例

```json
{
  "models": [
    {
      "id": "claude-3-5-sonnet-20241022",
      "name": "Claude 3.5 Sonnet",
      "provider": "anthropic",
      "apiKey": "ANTHROPIC_API_KEY",
      "contextWindow": 200000,
      "maxOutput": 8192
    },
    {
      "id": "my-local-llm",
      "name": "My Local LLM",
      "provider": "openai",
      "url": "http://localhost:11434/v1",
      "contextWindow": 8192,
      "maxOutput": 2048
    }
  ],
  "availableModels": [
    "claude-3-5-sonnet-20241022",
    "my-local-llm"
  ]
}
```

## 故障排查

### 配置未生效
1. 检查 JSON 格式是否正确
2. 确认文件路径是否正确
3. 查看日志输出确认配置是否被加载
4. 确认环境变量中的 API 密钥是否已设置

### 模型未在列表中显示
1. 检查模型 ID 是否在 `availableModels` 中列出
2. 确认 `models` 配置是否正确
3. 验证必填字段 (`id`, `name`, `provider`) 是否都已提供

### 热重载未触发
- 配置文件变更有 1 秒防抖延迟
- 确保文件确实被保存到磁盘
- 检查文件监听是否正常启动 (查看调试日志)

## 相关文件

- `packages/product/src/node/custom-models-product-provider.ts` - 自定义模型配置加载器
- `packages/product/src/common/available-models-filter-provider.ts` - 模型列表过滤器
