## 2025-26 全赛事数据导入（推荐 FBref）

你现在的 `球员.json` 已经支持：
- `appearances`: `starts/subs/minutes`
- `seasonStats`: `goals/assists/keyPasses/interceptions/clearances/saves/cleanSheets` 等

由于我无法直接替你访问并抓取外网数据，推荐用 **FBref 导出 CSV**，再用本项目的合并脚本写回 `球员.json`。

### 1) 从 FBref 导出 CSV（全赛事）
在 FBref 找到 Manchester United 2025-2026 赛季（All Competitions / 全赛事）相关表格后，分别导出：
- **Standard Stats**（用于：进球/助攻/出场分钟/首发/替补）
- **Passing**（用于：关键传球 Key Passes）
- **Defensive Actions**（用于：拦截/解围/抢断等）
- **Keeper**（用于：扑救/零封）

每个表格通常都有 “Share & Export” → “Get table as CSV”。

把导出的文件放到项目目录下的 `data/fbref/`：
- `data/fbref/standard.csv`
- `data/fbref/passing.csv`
- `data/fbref/defense.csv`
- `data/fbref/keeper.csv`

### 2) 运行合并脚本写回 `球员.json`
在项目根目录执行：

```bash
node tools/merge_fbref_stats.mjs --playersJson "球员.json" --standard "data/fbref/standard.csv" --passing "data/fbref/passing.csv" --defense "data/fbref/defense.csv" --keeper "data/fbref/keeper.csv"
```

成功后会直接更新 `球员.json`（只写入/覆盖 `appearances` 和 `seasonStats` 字段，其它字段不动）。

### 3) 刷新网页
本地服务器下刷新 `http://localhost:8000`，球员卡会自动显示新数据。


