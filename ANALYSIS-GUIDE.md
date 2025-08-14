# JavaScript代码分析工具指南

## 文件结构

- `cli-beautified.js` - 美化后的完整代码（15MB，368,120行）
- `cli-modules/` - 拆分后的模块目录（2239个模块）
- `split-code.js` - 代码拆分工具
- `analyze-advanced.js` - 高级分析工具
- `deobfuscate.js` - 反混淆工具

## 工具使用

### 1. 代码拆分工具 (split-code.js)

将大文件拆分成可管理的模块：

```bash
node split-code.js [输入文件] [输出目录]
```

功能：
- 自动识别和提取模块
- 按大小拆分成块
- 生成分析报告
- 创建索引文件

### 2. 高级分析工具 (analyze-advanced.js)

深入分析代码结构和功能：

```bash
# 搜索特定关键词
node analyze-advanced.js search console

# 提取特定功能模块
node analyze-advanced.js extract auth  # 提取认证相关
node analyze-advanced.js extract api   # 提取API相关
node analyze-advanced.js extract error # 提取错误处理

# 分析模块依赖
node analyze-advanced.js deps pH

# 生成调用图
node analyze-advanced.js graph

# 查看统计信息
node analyze-advanced.js stats
```

支持的功能提取类型：
- `api` - API和网络请求
- `auth` - 认证和授权
- `error` - 错误处理
- `crypto` - 加密功能
- `file` - 文件操作
- `process` - 进程管理
- `ui` - UI渲染
- `data` - 数据处理
- `event` - 事件系统
- `stream` - 流处理

### 3. 反混淆工具 (deobfuscate.js)

处理新的混淆文件：

```bash
node deobfuscate.js [输入文件] [输出文件]
```

## 分析结果

### 代码规模
- 总行数：368,120
- 模块数：2,239
- 函数数：70,924
- 导入语句：283
- 导出语句：49

### 功能分布
- 错误处理：10,004处引用
- 文件操作：3,179处引用
- 网络请求：2,581处引用
- Fetch API：2,232处引用
- 进程管理：1,664处引用
- DOM操作：1,288处引用
- 控制台：566处引用
- 加密：423处引用

### 最大模块
1. CcB：87,614行（主要逻辑）
2. nzB：13,025行
3. uL2：11,303行
4. Vi0：8,519行
5. vf1：7,222行

## 进阶分析建议

### 1. 查找特定功能
```bash
# 查找所有API端点
node analyze-advanced.js search endpoint

# 查找WebSocket相关
node analyze-advanced.js search websocket

# 查找数据库操作
node analyze-advanced.js search database
```

### 2. 提取和分析子系统
```bash
# 提取并分析认证系统
node analyze-advanced.js extract auth
cd cli-modules-auth
grep -r "token" *.js

# 提取错误处理机制
node analyze-advanced.js extract error
cd cli-modules-error
grep -r "catch" *.js
```

### 3. 构建依赖图
```bash
# 分析核心模块
for module in pH tU M21 YO; do
  echo "=== Module $module ==="
  node analyze-advanced.js deps $module
done
```

### 4. 深入研究特定模块
```bash
# 查看最大的模块
less cli-modules/module-*-CcB.js

# 搜索特定模块中的功能
grep -n "function" cli-modules/module-*-CcB.js | head -20
```

## 注意事项

1. 变量名仍是混淆的（如 wlB, HlB），这是生产代码的特征
2. 某些模块可能相互依赖，需要上下文理解
3. 大模块（>1000行）可能包含多个功能，建议进一步拆分
4. 使用 `grep`, `awk`, `sed` 等工具可以进行更复杂的分析

## 下一步

如需更深入的分析，可以：

1. 使用AST分析工具（如 @babel/parser）解析代码结构
2. 编写自定义脚本提取特定模式
3. 使用可视化工具生成依赖关系图
4. 结合动态分析工具理解运行时行为