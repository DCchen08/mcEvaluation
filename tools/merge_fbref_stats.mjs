import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : true;
    args[key] = val;
    if (val !== true) i += 1;
  }
  return args;
}

function parseCsv(text) {
  // Minimal CSV parser with quotes support
  const rows = [];
  let row = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === `"` && next === `"`) {
        cur += `"`;
        i += 1;
      } else if (ch === `"`) {
        inQuotes = false;
      } else {
        cur += ch;
      }
      continue;
    }
    if (ch === `"`) {
      inQuotes = true;
      continue;
    }
    if (ch === ",") {
      row.push(cur);
      cur = "";
      continue;
    }
    if (ch === "\n") {
      row.push(cur);
      cur = "";
      // drop empty trailing lines
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
      continue;
    }
    if (ch === "\r") continue;
    cur += ch;
  }
  row.push(cur);
  if (row.some((c) => c.trim() !== "")) rows.push(row);
  return rows;
}

function toNum(v) {
  if (v == null) return 0;
  const s = String(v).replace(/,/g, "").trim();
  if (!s) return 0;
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

function normName(name) {
  return String(name || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function rowsToObjects(rows) {
  if (!rows.length) return [];
  const header = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => {
    const obj = {};
    for (let i = 0; i < header.length; i += 1) obj[header[i]] = r[i];
    return obj;
  });
}

function indexByPlayerName(objs) {
  const map = new Map();
  for (const o of objs) {
    const player = o.Player || o.player || o.Name || o.name;
    if (!player) continue;
    map.set(normName(player), o);
  }
  return map;
}

function safeRead(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

const args = parseArgs(process.argv);
const playersJsonPath = args.playersJson || "球员.json";
const standardPath = args.standard;
const passingPath = args.passing;
const defensePath = args.defense;
const keeperPath = args.keeper;

if (!standardPath || !passingPath || !defensePath || !keeperPath) {
  console.error(
    "Usage: node tools/merge_fbref_stats.mjs --playersJson 球员.json --standard data/fbref/standard.csv --passing data/fbref/passing.csv --defense data/fbref/defense.csv --keeper data/fbref/keeper.csv"
  );
  process.exit(1);
}

const playersJsonRaw = safeRead(playersJsonPath);
const playersData = JSON.parse(playersJsonRaw);
if (!Array.isArray(playersData.players)) {
  console.error("Invalid players json: missing players[]");
  process.exit(1);
}

const standard = indexByPlayerName(rowsToObjects(parseCsv(safeRead(standardPath))));
const passing = indexByPlayerName(rowsToObjects(parseCsv(safeRead(passingPath))));
const defense = indexByPlayerName(rowsToObjects(parseCsv(safeRead(defensePath))));
const keeper = indexByPlayerName(rowsToObjects(parseCsv(safeRead(keeperPath))));

let updated = 0;
let missing = 0;

for (const p of playersData.players) {
  const key = normName(p.name);
  const st = standard.get(key);
  const pa = passing.get(key);
  const de = defense.get(key);
  const ke = keeper.get(key);

  if (!st && !pa && !de && !ke) {
    missing += 1;
    continue;
  }

  // FBref columns are commonly: Gls, Ast, Starts, Subs, Min, KP, Int, Clr, Tkl, Saves, CS
  const appearances = {
    starts: toNum(st?.Starts ?? st?.start ?? st?.["Starts"] ?? st?.["Start"]),
    subs: toNum(st?.Subs ?? st?.Sub ?? st?.["Subs"] ?? st?.["Sub"]),
    minutes: toNum(st?.Min ?? st?.Minutes ?? st?.["Min"] ?? st?.["Minutes"]),
  };

  const seasonStats = {
    goals: toNum(st?.Gls ?? st?.Goals ?? st?.["Gls"] ?? st?.["Goals"]),
    assists: toNum(st?.Ast ?? st?.Assists ?? st?.["Ast"] ?? st?.["Assists"]),
    keyPasses: toNum(pa?.KP ?? pa?.["KP"] ?? pa?.["Key Passes"] ?? pa?.["KeyPasses"]),
    tackles: toNum(de?.Tkl ?? de?.["Tkl"]),
    interceptions: toNum(de?.Int ?? de?.["Int"]),
    clearances: toNum(de?.Clr ?? de?.["Clr"]),
    saves: toNum(ke?.Saves ?? ke?.["Saves"]),
    cleanSheets: toNum(ke?.CS ?? ke?.["CS"] ?? ke?.["Clean Sheets"] ?? ke?.["CleanSheets"]),
  };

  p.appearances = appearances;
  p.seasonStats = seasonStats;
  updated += 1;
}

// backup
ensureDir("data/backups");
const backupPath = path.join("data/backups", `球员.json.bak.${Date.now()}`);
fs.writeFileSync(backupPath, playersJsonRaw, "utf8");

fs.writeFileSync(playersJsonPath, JSON.stringify(playersData, null, 2) + "\n", "utf8");

console.log(`Updated players: ${updated}`);
console.log(`Missing (no matching rows): ${missing}`);
console.log(`Backup created: ${backupPath}`);


