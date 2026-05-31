const fs = require("fs");
const path = require("path");

const root = __dirname;
const indexPath = path.join(root, "index.html");

function fail(message) {
  console.error("FAIL:", message);
  process.exitCode = 1;
}

function assertFile(filePath, label) {
  if (!fs.existsSync(filePath)) {
    fail(`${label} missing: ${path.relative(root, filePath)}`);
    return "";
  }
  return fs.readFileSync(filePath, "utf8");
}

const html = assertFile(indexPath, "entry file");
if (html) {
  const forbidden = [
    /fetch\s*\(/i,
    /XMLHttpRequest/i,
    /WebSocket/i,
    /axios/i,
    /https?:\/\//i,
    /<script\s+[^>]*src=/i,
    /<link\s+[^>]*href=/i,
    /window\.location/i,
    /<a\s/i,
  ];

  forbidden.forEach((pattern) => {
    if (pattern.test(html)) {
      fail(`forbidden pattern found: ${pattern}`);
    }
  });

  [
    "断线殖民地",
    "gameCanvas",
    "localStorage",
    "哎呀，出错了，请重启试试吧~",
    "斩",
    "闪",
    "镖",
    "slashArcs",
    "drawSlashArcs",
    "cooldownText",
    "ultimateEnergy",
    "useUltimate",
    "居",
    "requestAnimationFrame",
    "VISUAL_ENTRY_AUDIT",
    "playSyntheticSound",
    "state.world",
    "state.camera",
    "grantXp",
    "createRescuePoint",
    "drawRescuePoint",
    "vfxTag",
    "styleBias",
    "dominantStyleName",
    "finalStyleText",
    "任务清单",
  ].forEach((needle) => {
    if (!html.includes(needle)) {
      fail(`index.html missing required content: ${needle}`);
    }
  });

  const bytes = fs.statSync(indexPath).size;
  if (bytes >= 8 * 1024 * 1024) {
    fail(`index.html too large: ${bytes} bytes`);
  }
}

if (!process.exitCode) {
  console.log("PASS: lost colony demo checks passed");
}
