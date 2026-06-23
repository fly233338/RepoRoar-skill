#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const PLATFORMS = {
  "x-twitter": "X / Twitter",
  zhihu: "Zhihu",
  bilibili: "Bilibili",
  douyin: "Douyin",
  xiaohongshu: "Xiaohongshu",
  reddit: "Reddit",
  youtube: "YouTube",
};

const CORE_FILES = {
  "01-positioning.md": `# Project Positioning

## What this project is

## Who it is for

## Primary pain point

## Existing alternatives

## Why this project matters

## What is easy to demonstrate

## What is hard to explain

## Best promotion angle

## One-line positioning

## Short tagline options

## Claims to avoid
`,
  "02-promo-signals.md": `# Promotional Signals

## Strong signals

### 1. <signal>

Evidence:
Why it matters:
Best story angle:
Best-fit platforms:

## Medium signals

## Weak signals

## Not worth promoting yet

## Recommended main story
`,
  "03-platform-fit.md": `# Platform Fit

## Recommended platforms

### 1. <platform>

Score:
Why this platform fits:
What to create:

### 2. <platform>

Score:
Why this platform fits:
What to create:

### 3. <platform>

Score:
Why this platform fits:
What to create:

## Not recommended

### <platform>

Score:
Why not:
`,
  "04-evidence-and-risk.md": `# Evidence and Risk Check

## Claims supported by repository evidence

## Claims that need manual verification

## Claims to avoid

## Possible exaggerations

## Platform-specific risks

## Final review checklist
`,
};

function platformDraft(platformName) {
  return `# ${platformName} Draft

## Why this platform fits

## Target audience

## Main hook

## Draft content

## Suggested title

## Suggested assets

## CTA

## Evidence used

## Manual edits recommended

## Risks before publishing
`;
}

function usage() {
  console.error(`Usage:
  node export-promo-kit.js --init --out promo-kit --platforms x-twitter,reddit
  node export-promo-kit.js --input kit.json --out promo-kit`);
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const parsed = {
    init: false,
    input: null,
    out: "promo-kit",
    platforms: [],
  };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--init") {
      parsed.init = true;
    } else if (arg === "--input") {
      parsed.input = args[i + 1];
      i += 1;
    } else if (arg === "--out") {
      parsed.out = args[i + 1];
      i += 1;
    } else if (arg === "--platforms") {
      parsed.platforms = parsePlatformList(args[i + 1] || "");
      i += 1;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  if (!parsed.init && !parsed.input) {
    usage();
    process.exit(1);
  }
  return parsed;
}

function parsePlatformList(raw) {
  if (!raw.trim()) return [];
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function validatePlatforms(platforms) {
  const invalid = platforms.filter((platform) => !PLATFORMS[platform]);
  if (invalid.length) {
    throw new Error(`Invalid platform slug(s): ${invalid.join(", ")}. Valid slugs: ${Object.keys(PLATFORMS).join(", ")}`);
  }
}

function writeFileIfMissing(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content, "utf8");
  }
}

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
}

function initKit(outDir, platforms) {
  validatePlatforms(platforms);
  fs.mkdirSync(outDir, { recursive: true });
  for (const [fileName, content] of Object.entries(CORE_FILES)) {
    writeFileIfMissing(path.join(outDir, fileName), content);
  }
  const selectedDir = path.join(outDir, "selected-platforms");
  fs.mkdirSync(selectedDir, { recursive: true });
  for (const platform of platforms) {
    writeFileIfMissing(path.join(selectedDir, `${platform}.md`), platformDraft(PLATFORMS[platform]));
  }
}

function renderSection(title, value) {
  if (Array.isArray(value)) {
    return `## ${title}\n\n${value.map((item) => `- ${String(item)}`).join("\n")}\n`;
  }
  return `## ${title}\n\n${value == null ? "" : String(value)}\n`;
}

function renderPositioning(data) {
  const fields = [
    ["What this project is", data.whatThisProjectIs],
    ["Who it is for", data.whoItIsFor],
    ["Primary pain point", data.primaryPainPoint],
    ["Existing alternatives", data.existingAlternatives],
    ["Why this project matters", data.whyThisProjectMatters],
    ["What is easy to demonstrate", data.whatIsEasyToDemonstrate],
    ["What is hard to explain", data.whatIsHardToExplain],
    ["Best promotion angle", data.bestPromotionAngle],
    ["One-line positioning", data.oneLinePositioning],
    ["Short tagline options", data.shortTaglineOptions],
    ["Claims to avoid", data.claimsToAvoid],
  ];
  return `# Project Positioning\n\n${fields.map(([title, value]) => renderSection(title, value)).join("\n")}`;
}

function renderSignals(data) {
  return data.markdown || CORE_FILES["02-promo-signals.md"];
}

function renderPlatformFit(data) {
  return data.markdown || CORE_FILES["03-platform-fit.md"];
}

function renderEvidence(data) {
  return data.markdown || CORE_FILES["04-evidence-and-risk.md"];
}

function renderDraft(platform, data) {
  const platformName = PLATFORMS[platform] || data.platform || platform;
  const fields = [
    ["Why this platform fits", data.whyThisPlatformFits],
    ["Target audience", data.targetAudience],
    ["Main hook", data.mainHook],
    ["Draft content", data.draftContent],
    ["Suggested title", data.suggestedTitle],
    ["Suggested assets", data.suggestedAssets],
    ["CTA", data.cta],
    ["Evidence used", data.evidenceUsed],
    ["Manual edits recommended", data.manualEditsRecommended],
    ["Risks before publishing", data.risksBeforePublishing],
  ];
  return `# ${platformName} Draft\n\n${fields.map(([title, value]) => renderSection(title, value)).join("\n")}`;
}

function renderKit(inputPath, outDir) {
  const payload = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const selected = Object.keys(payload.platformDrafts || {});
  validatePlatforms(selected);

  fs.mkdirSync(outDir, { recursive: true });
  writeFile(path.join(outDir, "01-positioning.md"), renderPositioning(payload.positioning || {}));
  writeFile(path.join(outDir, "02-promo-signals.md"), renderSignals(payload.promoSignals || {}));
  writeFile(path.join(outDir, "03-platform-fit.md"), renderPlatformFit(payload.platformFit || {}));
  writeFile(path.join(outDir, "04-evidence-and-risk.md"), renderEvidence(payload.evidenceAndRisk || {}));

  const selectedDir = path.join(outDir, "selected-platforms");
  fs.mkdirSync(selectedDir, { recursive: true });
  for (const platform of selected) {
    writeFile(path.join(selectedDir, `${platform}.md`), renderDraft(platform, payload.platformDrafts[platform] || {}));
  }
}

function main() {
  try {
    const args = parseArgs(process.argv);
    const outDir = path.resolve(args.out);
    if (args.init) {
      initKit(outDir, args.platforms);
    } else {
      renderKit(path.resolve(args.input), outDir);
    }
    console.log(`Wrote promo kit to ${outDir}`);
  } catch (error) {
    console.error(`[export-promo-kit] ${error.message}`);
    process.exit(1);
  }
}

main();
