#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ORDER = [
  "x-twitter",
  "zhihu",
  "bilibili",
  "douyin",
  "xiaohongshu",
  "reddit",
  "youtube",
];

function usage() {
  console.error(`Usage:
  node scripts/list-platforms.js [--json]
  node skills/reporoar/scripts/list-platforms.js [--json]`);
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const parsed = { json: false };
  for (const arg of args) {
    if (arg === "--json") {
      parsed.json = true;
    } else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  return parsed;
}

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(content, filePath) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    throw new Error(`Missing frontmatter: ${filePath}`);
  }
  const metadata = {};
  let currentArrayKey = null;
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    if (!line.trim() || line.trimStart().startsWith("#")) continue;

    const arrayItem = line.match(/^\s*-\s+(.+)$/);
    if (arrayItem) {
      if (!currentArrayKey) {
        throw new Error(`Array item without key in ${filePath}: ${line}`);
      }
      metadata[currentArrayKey].push(unquote(arrayItem[1]));
      continue;
    }

    const keyValue = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!keyValue) {
      throw new Error(`Unsupported frontmatter line in ${filePath}: ${line}`);
    }
    const key = keyValue[1];
    const value = keyValue[2];
    if (value === "") {
      metadata[key] = [];
      currentArrayKey = key;
    } else {
      metadata[key] = unquote(value);
      currentArrayKey = null;
    }
  }
  return metadata;
}

function loadPlatforms() {
  const skillRoot = path.resolve(__dirname, "..");
  const platformDir = path.join(skillRoot, "references", "platforms");
  const files = fs
    .readdirSync(platformDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => path.join(platformDir, file));

  const platforms = files.map((filePath) => {
    const content = fs.readFileSync(filePath, "utf8");
    const metadata = parseFrontmatter(content, filePath);
    for (const key of ["id", "name", "description"]) {
      if (!metadata[key]) throw new Error(`Missing ${key} in ${filePath}`);
    }
    return {
      id: metadata.id,
      name: metadata.name,
      description: metadata.description,
      outputs: Array.isArray(metadata.outputs) ? metadata.outputs : [],
      reference: path.relative(skillRoot, filePath).replace(/\\/g, "/"),
    };
  });

  return platforms.sort((a, b) => {
    const ai = ORDER.indexOf(a.id);
    const bi = ORDER.indexOf(b.id);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi) || a.id.localeCompare(b.id);
  });
}

function renderMarkdown(platforms) {
  const lines = ["# Platform Selection Summaries", ""];
  for (const platform of platforms) {
    lines.push(`## ${platform.id} - ${platform.name}`);
    lines.push("");
    lines.push(platform.description);
    lines.push("");
    lines.push(`Outputs: ${platform.outputs.join(", ") || "n/a"}`);
    lines.push(`Reference: ${platform.reference}`);
    lines.push("");
  }
  return `${lines.join("\n")}\n`;
}

function main() {
  try {
    const args = parseArgs(process.argv);
    const platforms = loadPlatforms();
    if (args.json) {
      process.stdout.write(`${JSON.stringify(platforms, null, 2)}\n`);
    } else {
      process.stdout.write(renderMarkdown(platforms));
    }
  } catch (error) {
    console.error(`[list-platforms] ${error.message}`);
    process.exit(1);
  }
}

main();
