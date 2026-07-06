# hue Analysis: BridgeU → Comenius 改进建议

## BridgeU 精确 Token（从 DOM computed styles 提取）

```
Brand (teal):       #065264  → rgb(6, 82, 100)
Accent (cyan):      #0FBBDB  → rgb(15, 187, 219)
Tag (red):          #DB0F67  → rgb(219, 15, 103)
Warm bg:            #F8F4F0  → rgb(248, 244, 240)
Text muted:         #909898  → rgb(144, 152, 152)
Dark text:          #0E1636  → rgb(14, 22, 54)
Secondary dark:     #605E80  → rgb(96, 94, 128)
White:              #FFFFFF

H1: 52px/700/1.3/-0.32px
H2: 48px/700/1.2/-0.32px
H3: 40px/700/1.3/-0.32px
H4: 20px/700/1.2/-0.32px
Body: 16px/400/1.5
Tag: 12px/700/uppercase/-0.32px

CTA Button: 100px radius, 12px 28.8px padding, 50px height
Tag Label: 4px radius, 8px 11px padding
Card/Tile: 10px radius, 24px padding, #F8F4F0 bg
Container: 1312px max-width
Shadows: NONE
```

## Comenius 当前状态 vs BridgeU

| Token | BridgeU (原版) | Comenius (当前 globals.css) | 差距 |
|-------|-------------|---------------------------|------|
| --primary | #065264 | #065264 | ✅ 匹配 |
| --accent | #0FBBDB (cyan) | #0FBBDB | ✅ 匹配 |
| --destructive | #DB0F67 | #DB0F67 | ✅ 匹配 |
| --secondary | #F8F4F0 | #F8F4F0 | ✅ 匹配 |
| --muted-foreground | #909898 | #909898 | ✅ 匹配 |
| --radius | 0px (cards) / 100px (buttons) | 0rem | ✅ 匹配 |
| Font heading | Wix Madefor Display | Wix Madefor Display | ✅ 匹配 |
| Font body | Work Sans | Work Sans | ✅ 匹配 |
| Shadow | none | none !important | ✅ 匹配 |
| Container max-width | 1312px (82rem) | 无限制 | ❌ 缺 |
| Card padding | 24px | shadcn 默认 24px (p-6) | ✅ 匹配 |
| Button pill | 50px height, 12px 28.8px | pill variant 已加 | ✅ 匹配 |

## hue 改进建议（按优先级）

### 1. 全局容器宽度限制
BridgeU 用 `max-width: 82rem (1312px)`。Comenius 内部页面没限制，内容在大屏上无边界。
**修复**: globals.css 加 `main { max-width: 82rem; margin: 0 auto; }`

### 2. 正文颜色 = 品牌色
BridgeU 正文用 #065264（= 品牌色），不是灰色。Comenius 某些页面用了 #909898 当正文，太浅。
**修复**: 全局 `--foreground` 已设为 #065264 ✅，检查是否有覆盖

### 3. 页面背景变化
BridgeU 用 warm beige (#F8F4F0) 做区域交替。Comenius 全站同色 bg。
**修复**: Portfolio / Dashboard 的 section 交替用 `bg-secondary`

### 4. 内联 SVG 图标尺寸
BridgeU 按钮里的图标是 17×17px 精确尺寸。Comenius 用 Lucide 默认 size。
**修复**: 按钮内图标统一 `w-4 h-4` (16px，接近 BridgeU 的 17px)

### 5. 标题字距统一
BridgeU 所有 h1-h6 用 `-0.32px` letter-spacing。Comenius 已设 `-0.02em` ✅

### 6. 信息层级：最多 2 个彩色
hue 规则：每屏 ≤ 2 个彩色。BridgeU 严格遵循（teal + cyan 或 teal + red）。
**修复**: 检查 Dashboard，去除多余的绿色、琥珀色标签

### 7. 加载状态
hue 要求：每个数据区有 skeleton/empty/error/loading 四态。
**当前状态**: Dashboard 只有 spinner，缺 skeleton
**修复**: 加简单骨架屏组件

## 评分

| 维度 | 得分 | 说明 |
|------|------|------|
| 颜色 | 9/10 | Token 完整匹配，缺容器宽度 |
| 字体 | 10/10 | Wix Madefor + Work Sans，字距收紧 |
| 间距 | 8/10 | 基础正确，缺容器 max-width |
| 圆角 | 9/10 | 0px 全局 + 100px pill 按钮 |
| 阴影 | 10/10 | 零阴影 |
| 组件 | 7/10 | Button 已有 pill，Card 缺 warm bg 变体 |
| 状态覆盖 | 5/10 | 缺 skeleton + error 态 |
| **总评** | **8.3/10** | 设计基础扎实，状态覆盖需补 |
