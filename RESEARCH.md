# JsonToCSV - 开源调研报告

> 调研时间: 2026-06-11

## 核心需求

开发者经常需要将 JSON 数据转换为 CSV 格式：
- API 返回的 JSON 需要导出为 Excel
- 数据分析需要 CSV 格式
- 数据迁移需要格式转换

## 需求证据

1. **npm trends** — `json2csv` 每周 200K+ 下载
2. **Stack Overflow** — "JSON to CSV" 相关问题 20,000+
3. **GitHub** — json2csv (4K+ stars)

## 竞品分析

### 1. json2csv (GitHub 4K+ stars)
- **优势**: 功能完整，支持复杂嵌套
- **不足**: CLI 为主，无 web UI

### 2. PapaParse (GitHub 10K+ stars)
- **优势**: CSV 解析器，功能强大
- **不足**: 主要用于解析，非转换

### 3. 在线转换工具
- **优势**: Web 端使用
- **不足**: UI 基础，功能有限

## 我们的差异化

1. **Web UI** — 浏览器中直接使用
2. **实时预览** — 输入 JSON 立即看到 CSV
3. **嵌套支持** — 支持深层嵌套对象
4. **自定义选项** — 分隔符、引号、标题行
5. **深浅色主题** — 现代 UI 设计
6. **中文支持** — 中文界面

## 技术选型

- **框架**: React + TypeScript + Vite
- **UI**: Tailwind CSS
- **JSON 解析**: 原生 JSON.parse
- **CSV 生成**: 自定义转换器
- **部署**: GitHub Pages
