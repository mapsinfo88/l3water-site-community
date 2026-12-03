#!/usr/bin/env node
/**
 * 官网/社区内容红线扫描（S-03 / S-13）。
 * 扫全站将要发布的内容；命中任一规则则以非零退出，CI 直接失败。
 * 规则宁可保守：误报时改文案，不要在红线上开口子。
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();

const RULES = [
  { name: "明文口令", re: /scada123456|sjs@123|l3water-local-dev-secret/gi },
  { name: "内网地址", re: /192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}/g },
  { name: "连接串", re: /jdbc:mysql:\/\//gi },
  { name: "真实库表名", re: /event_report_ref|bpm_definition_binding|sys_token_revoke|v_scada/gi },
  { name: "生产库基线文件", re: /01-schema\.sql|02-seed\.sql/gi },
  { name: "私有安装器", re: /install\.sh|upgrade\.sh|\/doctor\b/gi },
  { name: "凭据目录", re: /\.tools[\\/]/g },
  { name: "硬编码口令字段", re: /DEFAULT_PWD\s*=|password\s*[:=]\s*['"][^'"]+['"]/gi }
];

const EXTS = [".md", ".mts", ".ts", ".vue", ".html", ".svg", ".json", ".yml", ".yaml", ".csv"];
const SKIP_DIRS = new Set(["node_modules", "dist", "cache", ".temp", ".git"]);

function walk(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      out.push(...walk(p));
    } else if (EXTS.includes(name.slice(name.lastIndexOf(".")))) {
      out.push(p);
    }
  }
  return out;
}

const files = [
  ...walk(join(root, ".vitepress")),
  ...walk(join(root, "public")),
  ...walk(root).filter(p => !p.includes(`${root}/.`))
];
const unique = [...new Set(files)];

let hits = 0;
for (const file of unique) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const rule of RULES) {
      rule.re.lastIndex = 0;
      if (rule.re.test(line)) {
        console.error(`[红线] ${rule.name}: ${relative(root, file)}:${i + 1}\n  ${line.trim().slice(0, 160)}`);
        hits++;
      }
    }
  });
}

if (hits) {
  console.error(`\n发现 ${hits} 处红线内容，禁止发布。请改为抽象表述后再提交。`);
  process.exit(1);
}
console.log(`[红线扫描] ${RULES.length} 条规则通过，全站内容可发布（扫描 ${unique.length} 个文件）。`);
