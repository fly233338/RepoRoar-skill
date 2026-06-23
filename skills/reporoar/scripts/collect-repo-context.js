#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const https = require("https");

const MAX_TREE_FILES = 800;
const MAX_FILE_BYTES = 24000;
const MAX_DOC_FILES = 24;

const SKIP_DIRS = new Set([
  ".git",
  ".codex",
  "node_modules",
  "vendor",
  "dist",
  "build",
  "coverage",
  ".next",
  ".turbo",
  ".venv",
  "__pycache__",
]);

const MANIFEST_PATTERNS = [
  /^package\.json$/i,
  /^pyproject\.toml$/i,
  /^cargo\.toml$/i,
  /^go\.mod$/i,
  /^deno\.jsonc?$/i,
  /^requirements.*\.txt$/i,
  /^pom\.xml$/i,
  /^build\.gradle(\.kts)?$/i,
  /^dockerfile$/i,
  /^compose\.ya?ml$/i,
  /^\.github\/workflows\/[^/]+\.ya?ml$/i,
];

function usage() {
  console.error("Usage: node collect-repo-context.js <github-url-or-path> [--out repo-context.json]");
}

function parseArgs(argv) {
  const args = argv.slice(2);
  let input = null;
  let out = null;
  for (let i = 0; i < args.length; i += 1) {
    const value = args[i];
    if (value === "--out") {
      out = args[i + 1];
      i += 1;
    } else if (!input) {
      input = value;
    } else {
      throw new Error(`Unexpected argument: ${value}`);
    }
  }
  if (!input) {
    usage();
    process.exit(1);
  }
  return { input, out };
}

function parseGitHubUrl(input) {
  let url;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  if (!/^(www\.)?github\.com$/i.test(url.hostname)) return null;
  const parts = url.pathname.replace(/^\/+|\/+$/g, "").split("/");
  if (parts.length < 2) return null;
  const owner = parts[0];
  const repo = parts[1].replace(/\.git$/i, "");
  if (!owner || !repo) return null;
  return { owner, repo };
}

function githubRequest(apiPath) {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "RepoRoar-skill",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.github.com",
        path: apiPath,
        method: "GET",
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const body = Buffer.concat(chunks).toString("utf8");
          if (res.statusCode === 404) {
            resolve(null);
            return;
          }
          if (res.statusCode < 200 || res.statusCode >= 300) {
            reject(new Error(`GitHub API ${apiPath} failed with ${res.statusCode}: ${body.slice(0, 240)}`));
            return;
          }
          try {
            resolve(body ? JSON.parse(body) : null);
          } catch (error) {
            reject(new Error(`Failed to parse GitHub response for ${apiPath}: ${error.message}`));
          }
        });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

function capText(bufferOrText) {
  const buffer = Buffer.isBuffer(bufferOrText) ? bufferOrText : Buffer.from(String(bufferOrText), "utf8");
  const truncated = buffer.length > MAX_FILE_BYTES;
  return {
    text: buffer.subarray(0, MAX_FILE_BYTES).toString("utf8"),
    bytes: buffer.length,
    truncated,
  };
}

function isManifest(filePath) {
  const normalized = filePath.replace(/\\/g, "/").toLowerCase();
  return MANIFEST_PATTERNS.some((pattern) => pattern.test(normalized.split("/").pop()) || pattern.test(normalized));
}

function isReadme(filePath) {
  return /^readme(\.[a-z0-9]+)?$/i.test(path.basename(filePath));
}

function isDocsOrExample(filePath) {
  const normalized = filePath.replace(/\\/g, "/").toLowerCase();
  return (
    normalized.startsWith("docs/") ||
    normalized.startsWith("doc/") ||
    normalized.startsWith("examples/") ||
    normalized.startsWith("example/") ||
    normalized.startsWith("demo/") ||
    normalized.startsWith("demos/") ||
    normalized.startsWith("screenshots/") ||
    normalized.includes("/examples/") ||
    normalized.includes("/demo/")
  );
}

function evidenceFromText(kind, filePath, text) {
  const firstLines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 8)
    .join(" ");
  return {
    kind,
    path: filePath,
    excerpt: firstLines.slice(0, 700),
  };
}

async function readGitHubFile(owner, repo, ref, filePath, warnings) {
  const encodedPath = filePath.split("/").map(encodeURIComponent).join("/");
  const content = await githubRequest(`/repos/${owner}/${repo}/contents/${encodedPath}?ref=${encodeURIComponent(ref)}`);
  if (!content || content.type !== "file" || !content.content) return null;
  const decoded = Buffer.from(content.content, content.encoding || "base64");
  const capped = capText(decoded);
  if (capped.truncated) warnings.push(`Truncated ${filePath} to ${MAX_FILE_BYTES} bytes.`);
  return {
    path: filePath,
    text: capped.text,
    bytes: capped.bytes,
    truncated: capped.truncated,
  };
}

async function collectGitHub(input, parsed) {
  const warnings = [];
  const { owner, repo } = parsed;
  const repoInfo = await githubRequest(`/repos/${owner}/${repo}`);
  if (!repoInfo) throw new Error(`Repository not found: ${owner}/${repo}`);
  const branch = repoInfo.default_branch || "main";

  const readmeApi = await githubRequest(`/repos/${owner}/${repo}/readme`);
  let readme = null;
  if (readmeApi && readmeApi.content) {
    const capped = capText(Buffer.from(readmeApi.content, readmeApi.encoding || "base64"));
    if (capped.truncated) warnings.push(`Truncated README to ${MAX_FILE_BYTES} bytes.`);
    readme = {
      path: readmeApi.path || "README",
      text: capped.text,
      bytes: capped.bytes,
      truncated: capped.truncated,
    };
  }

  const treeResponse = await githubRequest(`/repos/${owner}/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
  const rawTree = Array.isArray(treeResponse && treeResponse.tree) ? treeResponse.tree : [];
  const files = rawTree
    .filter((item) => item.type === "blob")
    .map((item) => item.path)
    .sort();
  if (treeResponse && treeResponse.truncated) warnings.push("GitHub returned a truncated recursive tree.");
  if (files.length > MAX_TREE_FILES) warnings.push(`File tree capped at ${MAX_TREE_FILES} of ${files.length} files.`);
  const fileTree = files.slice(0, MAX_TREE_FILES);

  const manifestPaths = files.filter(isManifest).slice(0, MAX_DOC_FILES);
  const docPaths = files.filter((file) => isDocsOrExample(file) && /\.(md|mdx|txt|rst|adoc|png|jpe?g|gif|webp|svg)$/i.test(file)).slice(0, MAX_DOC_FILES);

  const manifests = [];
  for (const file of manifestPaths) {
    const item = await readGitHubFile(owner, repo, branch, file, warnings);
    if (item) manifests.push(item);
  }

  const docsAndExamples = [];
  for (const file of docPaths) {
    if (/\.(png|jpe?g|gif|webp|svg)$/i.test(file)) {
      docsAndExamples.push({ path: file, media: true });
      continue;
    }
    const item = await readGitHubFile(owner, repo, branch, file, warnings);
    if (item) docsAndExamples.push(item);
  }

  const latestRelease = await githubRequest(`/repos/${owner}/${repo}/releases/latest`);
  const commits = (await githubRequest(`/repos/${owner}/${repo}/commits?per_page=10`)) || [];
  const pulls = (await githubRequest(`/repos/${owner}/${repo}/pulls?state=all&per_page=10`)) || [];
  const issuesRaw = (await githubRequest(`/repos/${owner}/${repo}/issues?state=all&per_page=10`)) || [];
  const issues = issuesRaw.filter((issue) => !issue.pull_request);

  const evidenceIndex = [];
  if (readme) evidenceIndex.push(evidenceFromText("readme", readme.path, readme.text));
  for (const item of manifests) evidenceIndex.push(evidenceFromText("manifest", item.path, item.text));
  for (const item of docsAndExamples) {
    if (!item.media) evidenceIndex.push(evidenceFromText("docs_or_examples", item.path, item.text));
  }
  if (latestRelease) {
    evidenceIndex.push({
      kind: "release",
      path: latestRelease.html_url,
      excerpt: `${latestRelease.name || latestRelease.tag_name || "Latest release"} ${latestRelease.body || ""}`.trim().slice(0, 700),
    });
  }

  return {
    collectedAt: new Date().toISOString(),
    input,
    repository: {
      source: "github",
      owner,
      name: repoInfo.name,
      fullName: repoInfo.full_name,
      description: repoInfo.description,
      url: repoInfo.html_url,
      homepage: repoInfo.homepage,
      topics: repoInfo.topics || [],
      primaryLanguage: repoInfo.language,
      license: repoInfo.license && repoInfo.license.spdx_id,
      defaultBranch: branch,
      stars: repoInfo.stargazers_count,
    },
    readme,
    fileTree,
    manifests,
    docsAndExamples,
    release: latestRelease
      ? {
          name: latestRelease.name,
          tagName: latestRelease.tag_name,
          publishedAt: latestRelease.published_at,
          url: latestRelease.html_url,
          body: latestRelease.body ? latestRelease.body.slice(0, 1200) : "",
        }
      : null,
    recentCommits: commits.map((commit) => ({
      sha: commit.sha,
      message: commit.commit && commit.commit.message,
      author: commit.commit && commit.commit.author && commit.commit.author.name,
      date: commit.commit && commit.commit.author && commit.commit.author.date,
      url: commit.html_url,
    })),
    recentPullRequests: pulls.map((pull) => ({
      number: pull.number,
      title: pull.title,
      state: pull.state,
      createdAt: pull.created_at,
      updatedAt: pull.updated_at,
      url: pull.html_url,
    })),
    recentIssues: issues.map((issue) => ({
      number: issue.number,
      title: issue.title,
      state: issue.state,
      createdAt: issue.created_at,
      updatedAt: issue.updated_at,
      url: issue.html_url,
    })),
    evidenceIndex,
    warnings,
  };
}

function walkLocal(root, warnings) {
  const result = [];
  function walk(current) {
    if (result.length >= MAX_TREE_FILES) return;
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      if (result.length >= MAX_TREE_FILES) break;
      const absolute = path.join(current, entry.name);
      const relative = path.relative(root, absolute).replace(/\\/g, "/");
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name) || entry.name.startsWith(".tmp")) continue;
        walk(absolute);
      } else if (entry.isFile()) {
        result.push(relative);
      }
    }
  }
  walk(root);
  if (result.length >= MAX_TREE_FILES) warnings.push(`File tree capped at ${MAX_TREE_FILES} files.`);
  return result.sort();
}

function readLocalFile(root, relativePath, warnings) {
  const absolute = path.join(root, relativePath);
  const buffer = fs.readFileSync(absolute);
  const capped = capText(buffer);
  if (capped.truncated) warnings.push(`Truncated ${relativePath} to ${MAX_FILE_BYTES} bytes.`);
  return {
    path: relativePath,
    text: capped.text,
    bytes: capped.bytes,
    truncated: capped.truncated,
  };
}

async function collectLocal(input) {
  const warnings = [];
  const root = path.resolve(input);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new Error(`Local repository path not found: ${input}`);
  }
  const fileTree = walkLocal(root, warnings);
  const readmePath = fileTree.find(isReadme);
  const manifestPaths = fileTree.filter(isManifest).slice(0, MAX_DOC_FILES);
  const docPaths = fileTree
    .filter((file) => isDocsOrExample(file) && /\.(md|mdx|txt|rst|adoc|png|jpe?g|gif|webp|svg)$/i.test(file))
    .slice(0, MAX_DOC_FILES);

  const readme = readmePath ? readLocalFile(root, readmePath, warnings) : null;
  const manifests = manifestPaths.map((file) => readLocalFile(root, file, warnings));
  const docsAndExamples = docPaths.map((file) => {
    if (/\.(png|jpe?g|gif|webp|svg)$/i.test(file)) return { path: file, media: true };
    return readLocalFile(root, file, warnings);
  });

  const evidenceIndex = [];
  if (readme) evidenceIndex.push(evidenceFromText("readme", readme.path, readme.text));
  for (const item of manifests) evidenceIndex.push(evidenceFromText("manifest", item.path, item.text));
  for (const item of docsAndExamples) {
    if (!item.media) evidenceIndex.push(evidenceFromText("docs_or_examples", item.path, item.text));
  }

  return {
    collectedAt: new Date().toISOString(),
    input,
    repository: {
      source: "local",
      name: path.basename(root),
      path: root,
      description: null,
      topics: [],
      primaryLanguage: null,
      license: fileTree.find((file) => /^license(\.[a-z0-9]+)?$/i.test(path.basename(file))) || null,
    },
    readme,
    fileTree,
    manifests,
    docsAndExamples,
    release: null,
    recentCommits: [],
    recentPullRequests: [],
    recentIssues: [],
    evidenceIndex,
    warnings,
  };
}

async function main() {
  try {
    const { input, out } = parseArgs(process.argv);
    const parsedGitHub = parseGitHubUrl(input);
    const context = parsedGitHub ? await collectGitHub(input, parsedGitHub) : await collectLocal(input);
    const json = JSON.stringify(context, null, 2);
    if (out) {
      const outputPath = path.resolve(out);
      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      fs.writeFileSync(outputPath, `${json}\n`, "utf8");
    } else {
      process.stdout.write(`${json}\n`);
    }
  } catch (error) {
    console.error(`[collect-repo-context] ${error.message}`);
    process.exit(1);
  }
}

main();
