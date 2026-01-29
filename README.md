# Cursor TypeScript Demo

这是一个从 Go 迁移到 TypeScript 的演示项目。

## 功能

- **sumPositiveNumbers**: 计算数组中所有正数（大于0）的和

## 安装

```bash
npm install
```

## 使用

### 运行主程序

```bash
npm start
```

### 运行测试

```bash
# 运行所有测试
npm test

# 监听模式运行测试
npm run test:watch

# 生成测试覆盖率报告
npm run test:coverage
```

### 运行特定功能

```bash
# 测试 API 连接
npm run test-api

# 测试认证方法
npm run test-auth
```

### 构建项目

```bash
npm run build
```

构建后的文件将在 `dist/` 目录中。

## 项目结构

```
cursor-go-demo/
├── src/
│   ├── main.ts          # 主程序文件
│   └── main.test.ts     # 测试文件
├── dist/                # 编译输出目录
├── coverage/            # 测试覆盖率报告
├── package.json         # 项目依赖配置
├── tsconfig.json        # TypeScript 配置
├── jest.config.js       # Jest 测试配置
└── README.md            # 项目说明
```

## 测试覆盖

项目包含 **25 个单元测试**，覆盖以下场景：

- ✅ 基础功能测试（正数、负数、0）
- ✅ 边界情况测试（空数组、null、undefined）
- ✅ 复杂混合场景
- ✅ 大数值测试
- ✅ 小数测试（TypeScript 特有）

## 从 Go 迁移的变更

### 主要差异

1. **类型系统**: Go 的静态类型 → TypeScript 的类型注解
2. **空值处理**: Go 的 `nil` → TypeScript 的 `null`/`undefined`
3. **测试框架**: Go 的 `testing` → Jest
4. **包管理**: Go Modules → npm
5. **额外支持**: TypeScript 支持浮点数运算

### API 对比

| 功能 | Go | TypeScript |
|-----|-----|-----------|
| 函数名 | `SumPositiveNumbers` | `sumPositiveNumbers` |
| 参数类型 | `[]int` | `number[]` |
| 空值 | `nil` | `null \| undefined` |
| 返回值 | `int` | `number` |

## License

MIT
# Demo
