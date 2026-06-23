# RepoRoar

**Paste a GitHub repo. Get a promotion kit.**

RepoRoar is a Codex skill for open-source maintainers who ship code but hate marketing. It reads an existing GitHub repository, understands what the project does, finds what is worth promoting, chooses suitable platforms, and generates platform-specific drafts for human review.

Most open-source projects ship silently. RepoRoar helps your repo speak.

RepoRoar generates reviewable drafts. It does not auto-post, spam communities, or manipulate engagement.

---

**粘贴一个 GitHub 仓库，得到一套推广包。**

RepoRoar 是一个面向开源维护者的 Codex skill：它会读取已有 GitHub 仓库，理解项目定位，挖掘值得宣传的亮点，选择适合的平台，并生成可由人工审核的平台化推广草稿。

大多数开源项目发布时悄无声息。RepoRoar 帮你的仓库开口说话。

RepoRoar 只生成可审核草稿；它不会自动发帖、刷社区、或操纵互动数据。

## What It Does / 它能做什么

RepoRoar turns a repository into a local `promo-kit/`:

- Project positioning and tagline options
- Promotional signals grounded in repository context
- Platform fit scoring for X / Twitter, Zhihu, Bilibili, Douyin, Xiaohongshu, Reddit, and YouTube
- Platform-specific drafts only for recommended platforms
- Evidence, claim, and publishing-risk review notes

RepoRoar 会把仓库转成一个本地 `promo-kit/`：

- 项目定位与 tagline 选项
- 基于仓库信息挖掘的宣传亮点
- 面向 X / Twitter、知乎、B站、抖音、小红书、Reddit、YouTube 的平台适配评分
- 只为推荐平台生成草稿
- 证据、宣传说法与发布风险检查

## Why It Is Different / 它和普通 GPT 的区别

Generic GPT writes copy from whatever the user pasted. It often suggests too many platforms, misses platform fit, and may make claims that are not backed by repository evidence.

RepoRoar reads the repository systematically, identifies actual promotional signals, scores platform fit from compact platform descriptions, opens detailed platform docs only after selection, generates platform-native drafts, and flags unsupported claims before publishing.

普通 GPT 通常根据用户粘贴的内容直接写文案，容易写得泛、推荐平台过多、忽略平台适配，也可能生成仓库证据无法支撑的宣传说法。

RepoRoar 的重点不是“写几段文案”，而是建立一套推广流程：系统化读仓库、找真实宣传信号、先用平台描述评分、再只打开入选平台的详细文档，最后生成符合平台语境的草稿并标出风险。

## Supported Platforms / 支持平台

The MVP supports exactly:

- X / Twitter
- Zhihu / 知乎
- Bilibili / B站
- Douyin / 抖音
- Xiaohongshu / 小红书
- Reddit
- YouTube

GitHub is the input source, not an MVP promotion platform.

MVP 阶段只支持以上平台。GitHub 是输入来源，不作为当前版本的推广平台。

## Repository Description / 仓库简介

English:

```text
RepoRoar is a Codex skill that turns an open-source GitHub repository into a human-reviewable promotion kit with positioning, platform fit scoring, and platform-specific drafts.
```

中文：

```text
RepoRoar 是一个 Codex skill，可以把开源 GitHub 仓库转成可人工审核的推广包，包括项目定位、平台适配评分和平台化草稿。
```

## Install / 安装

The installable Codex skill is the nested folder:

```text
reporoar-skill/
```

The runtime skill name remains lowercase:

```text
$reporoar
```

可安装的 Codex skill 位于仓库内的 `reporoar-skill/` 目录。运行时 skill 名称保持小写，调用方式是 `$reporoar`。

For local isolated testing, copy the nested skill folder into a non-global skills directory, for example:

```text
.local-skills/reporoar-skill/
```

本地隔离测试时，可以把 `reporoar-skill/` 复制到 `.local-skills/reporoar-skill/`，不需要安装到全局 skills 目录。

## Example Usage / 使用示例

Ask Codex:

```text
Use $reporoar to create a promotion kit for https://github.com/user/repo
```

Or in Chinese:

```text
使用 $reporoar 为 https://github.com/user/repo 生成一套推广包。
```

Helper scripts can be run directly during development:

```powershell
node reporoar-skill/scripts/collect-repo-context.js https://github.com/user/repo --out repo-context.json
node reporoar-skill/scripts/list-platforms.js
node reporoar-skill/scripts/export-promo-kit.js --init --out promo-kit --platforms x-twitter,reddit
```

开发时也可以直接运行脚本收集仓库上下文、查看平台选择摘要、或初始化推广包结构。

## Output / 输出结构

```text
promo-kit/
  01-positioning.md
  02-promo-signals.md
  03-platform-fit.md
  04-evidence-and-risk.md
  selected-platforms/
    x-twitter.md
    reddit.md
```

Only selected platforms get draft files.

只有被推荐的平台才会生成对应草稿文件。

## How Platform Selection Works / 平台选择机制

RepoRoar keeps platform selection lightweight:

1. Read repository context.
2. Run `scripts/list-platforms.js` to load compact platform descriptions.
3. Score all seven MVP platforms.
4. Open only the detailed documents for selected platforms under `references/platforms/`.
5. Generate platform-specific drafts.

RepoRoar 的平台选择采用渐进式读取：

1. 先读取仓库上下文。
2. 运行 `scripts/list-platforms.js` 获取所有平台的精简 description。
3. 对七个平台打分。
4. 只打开入选平台在 `references/platforms/` 下的详细文档。
5. 生成对应平台的文案、视频脚本、截图建议等内容。

## Anti-Spam Policy / 反垃圾与反操纵原则

RepoRoar never:

- Auto-posts to platforms
- Generates fake testimonials
- Fabricates benchmarks or adoption numbers
- Pretends the maintainer is a neutral third party
- Suggests fake comments, upvotes, stars, or vote manipulation
- Suggests mass posting, mass DMs, ban evasion, or platform abuse

RepoRoar should always prefer human review, transparent self-promotion, platform-native tone, evidence-based claims, honest limitations, and useful content.

RepoRoar 永远不会：

- 自动发帖
- 生成虚假用户证言
- 编造 benchmark 或使用人数
- 假装维护者是中立第三方
- 建议虚假评论、点赞、star 或投票操纵
- 建议群发、私信轰炸、规避封禁或平台滥用

RepoRoar 默认鼓励人工审核、透明自荐、平台原生表达、基于证据的宣传说法、诚实限制和真正有用的内容。

## Limitations / 限制

RepoRoar can only reason from available repository context. Repositories with thin README files, no demos, no examples, or unclear releases may receive a "not ready for broad promotion" recommendation. Platform norms change, so maintainers should re-check current platform guidance before publishing high-stakes campaigns.

RepoRoar 只能基于可读到的仓库信息做判断。如果 README 很薄、没有 demo、没有 examples、release 不清楚，它可能会建议先完善演示或说明，再进行大范围推广。平台规则和社区风格会变化，重要发布前仍应复查最新平台规范。

## Repository Layout / 仓库结构

```text
RepoRoar-skill/
  README.md
  LICENSE
  reporoar-skill/
    SKILL.md
    agents/
    references/
      platforms/
    templates/
    scripts/
```

## Examples / 示例

This repository does not currently ship a hand-written example kit. The preferred example should be generated by running RepoRoar against this repository itself, then reviewing and committing the result.

当前仓库暂不提交手写示例推广包。更好的示例方式是：用 RepoRoar 直接分析本仓库，生成一套真实 `promo-kit/`，审核后再作为 example 提交。

## Contributing / 贡献

Contributions are welcome. Keep changes anti-spam by default and concise enough for runtime skill use. Platform document updates should make the frontmatter `description` sharper for platform selection and keep detailed guidance practical for draft generation.

欢迎贡献。请保持反垃圾、反操纵的默认立场，并让运行时 skill 内容保持简洁。更新平台文档时，优先让 frontmatter 里的 `description` 更适合模型做平台选择，同时让正文指导能直接帮助生成文案、视频脚本、截图建议等产物。
