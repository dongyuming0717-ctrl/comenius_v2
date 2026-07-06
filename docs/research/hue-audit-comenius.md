# Comenius V2 — hue Quality Audit

## Token 体系符合度

### ✅ 已达标
| 标准 | Comenius 状态 |
|------|-------------|
| 颜色角色明确（background, surface, text, accent, semantic） | ✅ globals.css 有完整 token |
| 深/浅双模式 | ✅ `:root` + `.dark` 都已定义 |
| 8px 基准间距 | ✅ 通过 Tailwind spacing scale |
| 字体显示/正文/等宽三角色 | ✅ Wix Madefor + Work Sans + Inter mono |
| 标题字距收紧 | ✅ `letter-spacing: -0.02em` |
| 语义色（success, warning, error） | ✅ |
| 零阴影策略 | ✅ 全局 `box-shadow: none` |

### ❌ 需改进
| 标准 | 问题 | 修复 |
|------|------|------|
| Anti-pattern: 禁止 emoji 在 UI chrome | Sidebar 已清理 ✅，但某些内部页面可能残留 | 批量搜索清理 |
| Anti-pattern: 每屏最多 2 个彩色 | Dashboard 同时出现 teal + green + amber 多个色 | 减到 brand + 灰度 |
| Anti-pattern: 圆角不超过 16px | Pill 按钮用 100px（BridgeU 风格），其他 0px ✅ |
| Component: 每个组件需 4 种变体 | Button 只有 default/outline/ghost，缺 pill/destructive/link | 已添加 pill 变体 ✅ |
| State patterns: 需空/加载/错误/禁用 4 态 | 大部分页面只有空态，缺加载骨架和错误态 | P7 待做 |
| 内容密度: 屏幕需看起来"真实" | Dashboard 较稀疏 | P1 任务导航增加了密度 ✅ |

## 基于 hue 标准的 P8 改进项

1. **全局色彩审计** — 搜索所有硬编码颜色，确保全部走 CSS 变量
2. **空态/错误态覆盖** — 给每个列表页加 empty state 组件
3. **加载骨架** — Dashboard 和数据页加 skeleton loader
4. **焦点态** — 所有可交互元素加 `focus-visible` 样式
5. **WCAG 对比度** — 跑 `validate.mjs` 类似的检查
