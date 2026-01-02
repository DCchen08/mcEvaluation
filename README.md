# 曼联阵容评价系统

一个 FIFA 风格的曼联球队阵容管理与评分系统，支持球员拖拽排阵、实时评分、赛季比赛评价等功能。

## 功能特性

### 阵容管理
- **多阵型支持**：4-3-3、4-2-3-1、3-5-2、3-4-2-1
- **拖拽排阵**：从球员库拖拽球员到阵型位置
- **球员评分**：点击已排阵球员进行评分（1-10分）和评论
- **位置分类**：球员按位置分组（前锋、中场、后卫、门将）

### 比赛评分
- **比赛列表**：显示赛季比赛，按结果着色（胜/平/负）
- **阵容显示**：每场比赛展示首发11人阵型图
- **替补席**：显示7名替补球员
- **教练评分**：独立的教练评分区域
- **球员评分**：对每位首发/替补球员进行单独评分
- **整体评分**：对比赛整体表现评分

### 数据持久化
- 所有评分数据自动保存到浏览器 localStorage
- 刷新页面后数据保留

### 视觉效果
- FIFA 风格深色主题
- Three.js 3D 动态背景
- 响应式设计，支持移动端

## 项目结构

```
webmanlian/
├── index.html              # 页面结构
├── app.js                  # 核心应用逻辑
├── styles.css              # 样式表
├── 球员.json               # 球员数据库
├── 比赛阵容.json           # 比赛阵容数据
├── manutd_2025-26_squad_stats.json  # 赛季统计覆盖数据
├── tools/
│   └── merge_fbref_stats.mjs        # FBref数据合并工具
├── DATA_IMPORT.md          # 数据导入指南
├── project-plan.md         # 项目规划
└── instruction.md          # 使用说明
```

## 快速开始

### 本地运行

由于项目使用 ES Modules 和 Fetch API，需要通过 HTTP 服务器运行：

```bash
# 使用 Python
cd webmanlian
python3 -m http.server 8080

# 或使用 Node.js
npx serve .

# 或使用 VS Code Live Server 插件
```

然后访问 `http://localhost:8080`

### 使用方法

1. **排阵**：从右侧球员库拖拽球员到左侧阵型位置
2. **评分球员**：点击已排阵的球员，弹出评分窗口
3. **切换阵型**：点击顶部阵型按钮（4-3-3等）
4. **比赛评分**：点击底部比赛卡片，查看阵容并评分

## 数据配置

### 球员数据 (球员.json)

```json
{
  "club": "Manchester United",
  "season": "2025-26",
  "players": [
    {
      "id": "bruno-fernandes",
      "name": "Bruno Fernandes",
      "shirtNumber": 8,
      "positionGroup": "MF",
      "primaryPosition": "Midfielder",
      "preferredSlots": ["CAM", "CM"],
      "appearances": { "starts": 0, "subs": 0, "minutes": 0 },
      "seasonStats": {
        "goals": 0,
        "assists": 0,
        "keyPasses": 0
      }
    }
  ]
}
```

### 比赛阵容数据 (比赛阵容.json)

```json
{
  "coaches": [
    { "id": "ruben-amorim", "name": "Ruben Amorim" }
  ],
  "matchLineups": {
    "mu-2025-08-16-ars": {
      "formation": "4-3-3",
      "starters": {
        "GK": "altay-bayindir",
        "LB": "patrick-dorgu",
        "CB1": "matthijs-de-ligt",
        "CB2": "lisandro-martinez",
        "RB": "diogo-dalot",
        "CDM": "manuel-ugarte",
        "CM": "kobbie-mainoo",
        "CAM": "bruno-fernandes",
        "LW": "amad",
        "ST": "joshua-zirkzee",
        "RW": "bryan-mbeumo"
      },
      "substitutes": [
        "tom-heaton",
        "harry-maguire",
        "luke-shaw",
        "casemiro",
        "mason-mount",
        "matheus-cunha",
        "benjamin-sesko"
      ],
      "coachId": "ruben-amorim"
    }
  }
}
```

### 添加新比赛

1. 在 `app.js` 的 `matches` 数组中添加比赛信息
2. 在 `比赛阵容.json` 的 `matchLineups` 中添加对应阵容

## 技术栈

- **HTML5** - 语义化页面结构
- **CSS3** - 深色主题、Flexbox/Grid布局、动画
- **JavaScript (ES6+)** - 模块化开发
- **Three.js** - 3D 动态背景效果
- **LocalStorage** - 客户端数据持久化

## 数据存储

评分数据存储在浏览器 localStorage 中：

| Key | 内容 |
|-----|------|
| `webmanlian:playerRatings:v1` | 球员评分（通用） |
| `webmanlian:matchRatings:v1` | 比赛评分（含球员/教练评分） |

### 比赛评分数据结构

```javascript
{
  "mu-2025-08-16-ars": {
    "rating": 7,           // 比赛整体评分
    "note": "表现不错",     // 比赛评论
    "playerRatings": {     // 球员单场评分
      "bruno-fernandes": { "rating": 8, "note": "进球+助攻" },
      "amad": { "rating": 7.5, "note": "跑位积极" }
    },
    "coachRating": {       // 教练评分
      "rating": 7,
      "note": "换人得当"
    }
  }
}
```

## 阵型位置说明

| 位置ID | 含义 |
|--------|------|
| GK | 守门员 |
| LB/RB | 左/右后卫 |
| CB1/CB2/CB3 | 中卫 |
| LWB/RWB | 左/右翼卫 |
| CDM/CDM1/CDM2 | 防守中场 |
| CM/CM1/CM2 | 中场 |
| CAM/CAM1/CAM2 | 攻击中场 |
| LW/RW | 左/右边锋 |
| ST/ST1/ST2 | 前锋 |

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 开发说明

### 添加新阵型

在 `app.js` 的 `formationTemplates` 中添加：

```javascript
"4-4-2": [
  { id: "GK", label: "守门员", role: "GK", x: 50, y: 93 },
  { id: "LB", label: "左后卫", role: "LB", x: 12, y: 75 },
  // ... 其他位置
]
```

### 导入 FBref 统计数据

```bash
node tools/merge_fbref_stats.mjs \
  --playersJson "球员.json" \
  --standard "data/fbref/standard.csv" \
  --passing "data/fbref/passing.csv" \
  --defense "data/fbref/defense.csv" \
  --keeper "data/fbref/keeper.csv"
```

## License

MIT
