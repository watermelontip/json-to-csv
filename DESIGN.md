# JsonToCSV - 产品设计文档

## 产品定位

**一句话**: 粘贴 JSON → 实时生成 CSV

JsonToCSV 是一个在线 JSON 转 CSV 工具，帮助开发者：
- 将 JSON 数据转换为 CSV 格式
- 支持嵌套对象和数组
- 自定义分隔符和引号
- 一键复制或下载 CSV

## 目标用户

1. 数据分析师（JSON 数据导出）
2. 后端开发者（API 数据转换）
3. 产品经理（数据报表）

## 核心功能（≤5）

| # | 功能 | 描述 | 参考来源 |
|---|------|------|----------|
| 1 | JSON 解析 | 解析 JSON 数组 | json2csv |
| 2 | CSV 生成 | 生成 CSV 格式 | 自研 |
| 3 | 嵌套支持 | 支持深层嵌套对象 | json2csv |
| 4 | 自定义选项 | 分隔符、引号、标题行 | 自研 |
| 5 | 下载导出 | 下载 CSV 文件 | 自研 |

## 页面结构

1. **输入区** — JSON 输入框
2. **输出区** — CSV 输出框
3. **选项面板** — 转换设置

## UI 设计方向

- **主题**: 深色为主，支持浅色切换
- **配色**: 橙色系 (#F97316) + 蓝色点缀 (#3B82F6)
- **布局**: 左右分栏（输入 | 输出）
- **参考**: VS Code 的代码编辑器风格
- **动效**: 实时更新时平滑过渡

## 技术架构

```
JsonToCSV/
├── src/
│   ├── components/
│   │   ├── JsonInput.tsx        # JSON 输入区
│   │   ├── CsvOutput.tsx        # CSV 输出区
│   │   ├── OptionsPanel.tsx     # 选项面板
│   │   ├── Header.tsx           # 页头
│   │   └── ThemeToggle.tsx      # 主题切换
│   ├── lib/
│   │   ├── converter.ts         # JSON 转 CSV 逻辑
│   │   └── sampleData.ts        # 示例数据
│   ├── hooks/
│   │   └── useTheme.ts          # 主题 hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## 竞品对比表

| 特性 | JsonToCSV (我们) | json2csv | PapaParse |
|------|------------------|----------|-----------|
| Web UI | ✅ | ❌ CLI | ❌ |
| 实时预览 | ✅ | ❌ | ❌ |
| 嵌套支持 | ✅ | ✅ | 部分 |
| 自定义选项 | ✅ | ✅ | ✅ |
| 下载导出 | ✅ | ✅ | ✅ |
| 深浅色 | ✅ | N/A | N/A |
| 纯前端 | ✅ | ❌ | ✅ |
