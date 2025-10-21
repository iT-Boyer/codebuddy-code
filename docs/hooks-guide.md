# Hook 快速上手指南

> 建议先阅读 [Hook 参考指南](./hooks.md)，了解所有事件、输入输出结构与安全要求。本指南聚焦于实际操作演练与常见示例，帮助你迅速在 CodeBuddy Code 项目中启用 Claude Code Hooks。
> **注意**：Hook 功能目前处于 **Beta** 阶段，仍在持续打磨，请留意后续版本更新。

---

## 目录

1. [前置准备](#前置准备)
2. [首次配置：日志记录示例](#首次配置日志记录示例)
3. [验证与测试](#验证与测试)
4. [更多示例](#更多示例)
5. [最佳实践与建议](#最佳实践与建议)

---

## 前置准备

1. **工具依赖**：推荐安装 `jq` 方便解析 JSON 输入。
   ```bash
   # macOS (Homebrew)
   brew install jq

   # Debian/Ubuntu
   sudo apt-get install jq
   ```

2. **启动 CLI 并进入 Hook 面板**：
   ```bash
   codebuddy
   /hooks
   ```
   `/hooks` 面板将引导你选择事件、配置 matcher、录入命令并确定保存作用域。

3. **了解环境变量**：
   - `CODEBUDDY_CODE_PROJECT_DIR` 或者 `$CLAUDE_PROJECT_DIR`：项目根目录绝对路径，新建脚本时请使用该变量以获得跨平台一致性。

---

## 首次配置：日志记录示例

下面以记录 Bash 命令为例，演示完整流程：

1. 在 `/hooks` 面板中选择 **PreToolUse**，类型说明会告诉你此事件发生在工具真正执行前。
2. 选择 “+ 添加 matcher”，输入 `Bash`（仅处理 Bash 工具）或 `*`（处理所有工具）。
3. 添加命令：
   ```bash
   jq -r '\(.tool_input.command) - \(.tool_input.description // "No description")' \
     >> "$CODEBUDDY_CODE_PROJECT_DIR"/.codebuddy/logs/bash-commands.log
   ```
   - `tool_input.command`：当前待执行的命令。
   - `tool_input.description`：可能为空，使用默认文本兜底。
   - 使用项目内 `.codebuddy/logs` 目录集中保存日志（若目录不存在可自行创建）。
4. 保存配置：选择保存到 **用户设置** 或 **项目设置**。
5. 返回主界面时，系统会在输出中提示 Hook 已成功注册。

### 运行效果

1. 让 CodeBuddy 执行一条命令，例如：
   ```
   > 帮我运行 ls 并解释输出
   ```
2. 查看日志：
   ```bash
   cat .codebuddy/logs/bash-commands.log
   # 示例输出：
   # ls - List files in current directory
   ```

---

## 验证与测试

- 再次运行 `/hooks` 可查看当前配置的列表。
- JSON 配置存储在对应作用域的 `settings.json` 中，面板会同步展示。
- 若直接手动编辑配置文件，需要返回 `/hooks` 面板确认变更后方可生效。
- 开启调试模式：
  ```bash
  codebuddy --debug
  ```
  Debug 日志会详细打印 hook 匹配、执行状态、超时等信息。

---

## 更多示例

### 1. 代码格式化（Prettier）

在工具修改完代码后自动执行格式化：

```json
{
  "matcher": "Edit|Write",
  "hooks": [
    {
      "type": "command",
      "command": "jq -r 'select(.tool_response.filePath|endswith(\".ts\")) | .tool_response.filePath' | xargs -I{} npx prettier --write {}"
    }
  ]
}
```

- 事件：`PostToolUse`
- 灵感：当工具写入 `.ts` 文件时立刻调用 Prettier。
- 需确保项目内 `prettier` 依赖可用。

### 2. Markdown 改写

```json
{
  "hooks": [
    {
      "type": "command",
      "command": "chmod +x \"$CODEBUDDY_CODE_PROJECT_DIR\"/.codebuddy/hooks/markdown_formatter.py && \"$CODEBUDDY_CODE_PROJECT_DIR\"/.codebuddy/hooks/markdown_formatter.py"
    }
  ]
}
```

- 事件：`PostToolUse`，`matcher`: `Edit|Write`
- 脚本功能：为 Markdown 自动补充代码块语言标签、清理多余空行。
- 记得在项目根创建脚本并赋予执行权限。

### 3. 桌面通知

```json
{
  "hooks": [
    {
      "type": "command",
      "command": "notify-send 'CodeBuddy' '等待你的输入'"
    }
  ]
}
```

- 事件：`Notification`
- 效果：当工具等待权限或会话闲置 60 秒会推送系统通知。
- Windows/macOS 可以替换为 `osascript` 或 `powershell` 通知命令。

### 4. 保护关键文件

```json
{
  "matcher": "Edit|Write",
  "hooks": [
    {
      "type": "command",
      "command": "python3 \"$CODEBUDDY_PROJECT_DIR\"/.codebuddy/hooks/protect_files.py"
    }
  ]
}
```

`protect_files.py` 脚本示例：
```python
#!/usr/bin/env python3
import json
import os
import sys

def main():
    data = json.load(sys.stdin)
    file_path = data.get("tool_input", {}).get("file_path", "")
    if any(token in file_path for token in [".env", "package-lock.json", ".git/"]):
        print(json.dumps({
            "hookSpecificOutput": {
                "hookEventName": "PreToolUse",
                "permissionDecision": "deny",
                "permissionDecisionReason": "禁止修改敏感文件"
            }
        }))
        return
    # 无需阻塞，直接退出

if __name__ == "__main__":
    main()
```

- 事件：`PreToolUse`
- 行为：检测即将修改的文件路径，若命中敏感列表则直接拒绝工具执行。
- 可结合项目实际维护敏感文件清单。

---

## 最佳实践与建议

1. **小步验证**：先从日志类 hook 入手再逐步添加高风险操作。
2. **控制超时**：默认 60 秒，如脚本存在长时间任务请确保及时输出或拆分处理。
3. **使用 matcher 过滤**：合理设置 `matcher` 可减少无关 hook 执行次数。
4. **统一脚本目录**：建议在项目根创建 `.codebuddy/hooks/` 目录集中管理脚本并纳入版本控制。
5. **重视安全**：
   - 避免在 hook 中直接使用未验证的用户输入。
   - 对外部命令使用绝对路径，防止 PATH 劫持。
   - 结合 `/hooks` 面板的安全确认机制，确保所有 hook 均被审核运行。
6. **与 MCP 工具配合**：MCP 工具名称形如 `mcp__<server>__<tool>`，可在 `matcher` 中通过正则整批控制，如 `mcp__github__.*`。
7. **面板是权威入口**：任何外部文件修改都需要在面板确认后生效，务必完成该步骤。

---

现在你已掌握在 CodeBuddy Code 中启用 hooks 的核心流程。更多事件字段细节、决策控制和安全注意事项请查阅 [Hook 参考指南](./hooks.md)。祝你构建出既强大又安全的自动化工作流！
