#!/bin/bash

# API Token 撤销助手脚本
# 此脚本会备份配置文件并清空 API tokens

set -e

CONFIG_FILE="$HOME/.cursor/mcp.json"
BACKUP_FILE="$HOME/.cursor/mcp.json.backup.$(date +%Y%m%d_%H%M%S)"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔐 API Token 撤销助手"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 检查配置文件是否存在
if [ ! -f "$CONFIG_FILE" ]; then
    echo "❌ 错误: 配置文件不存在: $CONFIG_FILE"
    exit 1
fi

echo "📁 配置文件位置: $CONFIG_FILE"
echo ""

# 备份原始配置文件
echo "💾 步骤 1: 备份当前配置..."
cp "$CONFIG_FILE" "$BACKUP_FILE"
echo "✅ 备份已保存到: $BACKUP_FILE"
echo ""

# 显示当前的 token（部分隐藏）
echo "🔍 步骤 2: 检查当前配置的 tokens..."
echo ""
echo "Jira Token:"
grep "JIRA_API_TOKEN" "$CONFIG_FILE" | sed 's/\(.\{20\}\).*/\1.../' || echo "  未找到"
echo ""
echo "Confluence Token:"
grep "CONFLUENCE_API_TOKEN" "$CONFIG_FILE" | sed 's/\(.\{20\}\).*/\1.../' || echo "  未找到"
echo ""

# 询问用户确认
read -p "⚠️  是否要清空配置文件中的 tokens? (y/N): " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ 操作已取消"
    exit 0
fi

echo ""
echo "🔄 步骤 3: 清空 tokens..."

# 使用 sed 替换 tokens 为空字符串
# macOS 的 sed 需要 -i '' 参数
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' 's/"JIRA_API_TOKEN": "[^"]*"/"JIRA_API_TOKEN": ""/g' "$CONFIG_FILE"
    sed -i '' 's/"CONFLUENCE_API_TOKEN": "[^"]*"/"CONFLUENCE_API_TOKEN": ""/g' "$CONFIG_FILE"
else
    # Linux
    sed -i 's/"JIRA_API_TOKEN": "[^"]*"/"JIRA_API_TOKEN": ""/g' "$CONFIG_FILE"
    sed -i 's/"CONFLUENCE_API_TOKEN": "[^"]*"/"CONFLUENCE_API_TOKEN": ""/g' "$CONFIG_FILE"
fi

echo "✅ Tokens 已清空"
echo ""

# 显示更新后的配置
echo "📋 步骤 4: 验证更新后的配置..."
echo ""
echo "Jira Token:"
grep "JIRA_API_TOKEN" "$CONFIG_FILE" || echo "  未找到"
echo ""
echo "Confluence Token:"
grep "CONFLUENCE_API_TOKEN" "$CONFIG_FILE" || echo "  未找到"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Token 撤销完成！"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 下一步操作:"
echo "   1. 重启 Cursor 应用程序"
echo "   2. 访问 Jira/Confluence 网页界面撤销旧 token"
echo "   3. 生成新的 API tokens"
echo "   4. 更新配置文件中的新 tokens"
echo ""
echo "📁 如需恢复原配置，运行:"
echo "   cp $BACKUP_FILE $CONFIG_FILE"
echo ""
