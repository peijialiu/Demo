# Jira 和 Confluence API 配置修复指南

## 🔍 测试结果诊断

根据测试结果，您的 Jira 和 Confluence API 配置存在以下问题：

### ❌ 问题：401 未授权错误

**Jira**: 所有 API 调用都返回 401 状态码  
**Confluence**: 所有 API 调用都返回 401 状态码

### 💡 根本原因

**API Token 无效或已过期**

这意味着您在 `~/.cursor/mcp.json` 中配置的 API Token 可能：
- 已经过期
- 从未正确生成
- 被撤销了
- 是错误的格式

---

## 🔧 解决方案

### 步骤 1: 生成新的 API Token

#### 对于 Atlassian Cloud (如果使用云版本):

1. 访问：https://id.atlassian.com/manage-profile/security/api-tokens
2. 点击 "Create API token"
3. 给 token 起个名字（例如："Cursor MCP Integration"）
4. 复制生成的 token（⚠️ 注意：只会显示一次！）

#### 对于 Jira/Confluence Server (Rakuten 内部服务器):

由于您使用的是 Rakuten 内部服务器，API Token 的生成方式可能不同：

**方法 1: 在 Jira/Confluence 个人设置中生成**
1. 登录 https://jira.rakuten-it.com/jira
2. 点击右上角的头像 → "Profile" 或 "个人设置"
3. 查找 "Security" 或"安全" 选项卡
4. 找到 "API Tokens" 或 "Personal Access Tokens"
5. 生成新的 token

**方法 2: 联系 IT 支持**
如果个人设置中没有生成 token 的选项：
- 联系 Rakuten IT 支持团队
- 询问如何为 API 访问生成 Personal Access Token
- 可能需要特殊的权限或审批流程

---

### 步骤 2: 更新配置文件

生成新的 API Token 后，更新您的 MCP 配置文件：

```bash
# 编辑配置文件
vi ~/.cursor/mcp.json
# 或使用其他编辑器
code ~/.cursor/mcp.json
```

**更新 Jira 配置**:
```json
"jira": {
  "command": "npx",
  "args": [
    "@modelcontextprotocol/server-jira"
  ],
  "env": {
    "JIRA_BASE_URL": "https://jira.rakuten-it.com/jira",
    "JIRA_EMAIL": "ts-peijia.liu@rakuten.com",
    "JIRA_API_TOKEN": "您的新Token"
  }
}
```

**更新 Confluence 配置**:
```json
"confluence": {
  "command": "npx",
  "args": [
    "@modelcontextprotocol/server-confluence"
  ],
  "env": {
    "CONFLUENCE_BASE_URL": "https://confluence.rakuten-it.com/confluence",
    "CONFLUENCE_EMAIL": "ts-peijia.liu@rakuten.com",
    "CONFLUENCE_API_TOKEN": "您的新Token"
  }
}
```

---

### 步骤 3: 更新测试脚本

同时也需要更新测试脚本中的 token：

```bash
# 编辑测试脚本
vi test_api.go
# 或使用其他编辑器
code test_api.go
```

在 `test_api.go` 文件顶部更新常量：
```go
const (
    JiraAPIToken      = "您的新Jira Token"
    ConfluenceAPIToken = "您的新Confluence Token"
)
```

---

### 步骤 4: 测试 URL 格式

如果更新 token 后仍然出现错误，可能是 URL 格式问题。尝试以下变体：

#### Jira URL 选项:
```json
"JIRA_BASE_URL": "https://jira.rakuten-it.com/jira"  // 当前使用
"JIRA_BASE_URL": "https://jira.rakuten-it.com"       // 尝试这个
```

#### Confluence URL 选项:
```json
"CONFLUENCE_BASE_URL": "https://confluence.rakuten-it.com/confluence"  // 当前使用
"CONFLUENCE_BASE_URL": "https://confluence.rakuten-it.com"             // 尝试这个
```

---

### 步骤 5: 重新测试

1. **重启 Cursor**（让 MCP 服务器重新加载配置）
2. **运行测试脚本**：
   ```bash
   cd /Users/ts-peijia.liu/Desktop/cursor-go-demo
   go run . test-api
   ```
3. 检查是否仍有 401 错误

---

## 🔐 安全注意事项

### ⚠️ 保护您的 API Token

API Token 和密码一样重要！请注意：

1. **不要分享** token 给其他人
2. **不要提交** 包含 token 的文件到 Git
3. **定期更换** token（建议每 3-6 个月）
4. **发现泄露立即撤销** 旧 token

### 📝 已暴露的 Token

⚠️ **重要**: 您的 token 已经在配置文件中，并且可能在聊天记录中。为了安全起见：

1. 立即撤销当前配置中的 token
2. 生成新的 token
3. 确保新 token 不会意外泄露

---

## 🧪 测试命令

### 运行完整测试
```bash
go run . test-api
```

### 快速测试（使用 curl）

**测试 Jira**:
```bash
curl -u "ts-peijia.liu@rakuten.com:您的Token" \
  https://jira.rakuten-it.com/jira/rest/api/2/myself
```

**测试 Confluence**:
```bash
curl -u "ts-peijia.liu@rakuten.com:您的Token" \
  https://confluence.rakuten-it.com/confluence/rest/api/user/current
```

如果这些 curl 命令返回 JSON 数据而不是 HTML 错误页面，说明认证成功！

---

## 🆘 仍然无法工作？

如果完成以上步骤后仍然无法工作，可能的原因：

### 1. VPN 连接
```bash
# 确保连接到 Rakuten VPN
# 检查是否能访问 Jira/Confluence 网页
ping jira.rakuten-it.com
```

### 2. 防火墙规则
- 公司防火墙可能阻止 API 访问
- 联系 IT 支持检查防火墙规则

### 3. API 访问权限
- 您的账户可能没有 API 访问权限
- 联系管理员请求 API 访问权限

### 4. 企业 SSO
- Rakuten 可能使用 SSO 认证
- 可能需要使用不同的认证方式（如 OAuth）

---

## 📚 相关资源

- [Atlassian API Token 文档](https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/)
- [Jira REST API 文档](https://developer.atlassian.com/cloud/jira/platform/rest/v2/)
- [Confluence REST API 文档](https://developer.atlassian.com/cloud/confluence/rest/v1/)
- [MCP GitHub 服务器文档](https://github.com/modelcontextprotocol/servers)

---

## 📞 获取帮助

如果需要帮助，可以：
1. 联系 Rakuten IT 支持
2. 查看公司内部的 Jira/Confluence 使用文档
3. 询问团队中的其他开发者是否成功配置过 API 访问
