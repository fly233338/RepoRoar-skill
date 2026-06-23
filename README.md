# RepoRoar

<p align="center">
  <a href="#english"><strong>English</strong></a>
  ·
  <a href="#中文"><strong>中文</strong></a>
</p>

<p align="center">
  <strong>Paste a GitHub repo. Get a promotion kit.</strong>
</p>

## English

RepoRoar is a skill for open-source maintainers who ship code but do not want to turn every release into a marketing project. It reads an existing GitHub repository, understands what the project does, finds what is worth promoting, chooses suitable platforms, and generates platform-specific drafts for human review.

Most open-source projects ship silently. RepoRoar helps your repo speak.

RepoRoar generates reviewable drafts. It does not auto-post, spam communities, or manipulate engagement.

### What It Does

RepoRoar turns a repository into a local `promo-kit/`:

- Project positioning and tagline options
- Promotional signals grounded in repository context
- Platform fit scoring for X / Twitter, Zhihu, Bilibili, Douyin, Xiaohongshu, Reddit, and YouTube
- Platform-specific drafts only for recommended platforms
- Evidence, claim, and publishing-risk review notes

### Why It Is Different

Generic GPT writes copy from whatever the user pasted. It often suggests too many platforms, misses platform fit, and may make claims that are not backed by repository evidence.

RepoRoar reads the repository systematically, identifies actual promotional signals, scores platform fit from compact platform descriptions, opens detailed platform docs only after selection, generates platform-native drafts, and flags unsupported claims before publishing.

### Supported Platforms

RepoRoar supports:

- X / Twitter
- Zhihu
- Bilibili
- Douyin
- Xiaohongshu
- Reddit
- YouTube

GitHub is the input source, not a promotion platform.

### Repository Description

```text
RepoRoar turns an open-source GitHub repository into a human-reviewable promotion kit with positioning, platform fit scoring, and platform-specific drafts.
```

### Install

Skill folder:

```text
skills/reporoar/
```

### Example Usage

Ask your agent:

```text
Use $reporoar to create a promotion kit for https://github.com/user/repo
```

### Output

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

### How Platform Selection Works

RepoRoar keeps platform selection lightweight:

1. Read repository context.
2. Load compact platform descriptions.
3. Score all supported platforms.
4. Open only the detailed documents for selected platforms.
5. Generate platform-specific drafts.

### Anti-Spam Policy

RepoRoar never:

- Auto-posts to platforms
- Generates fake testimonials
- Fabricates benchmarks or adoption numbers
- Pretends the maintainer is a neutral third party
- Suggests fake comments, upvotes, stars, or vote manipulation
- Suggests mass posting, mass DMs, ban evasion, or platform abuse

RepoRoar should always prefer human review, transparent self-promotion, platform-native tone, evidence-based claims, honest limitations, and useful content.

### Limitations

RepoRoar can only reason from available repository context. Repositories with thin README files, no demos, no examples, or unclear releases may receive a "not ready for broad promotion" recommendation. Platform norms change, so maintainers should re-check current platform guidance before publishing high-stakes campaigns.

### Repository Layout

```text
RepoRoar-skill/
  README.md
  LICENSE
  skills/
    reporoar/
    SKILL.md
    agents/
    references/
      platforms/
    templates/
    scripts/
```

### Contributing

Contributions are welcome. Keep changes anti-spam by default and concise enough for runtime skill use. Platform document updates should make the frontmatter `description` sharper for platform selection and keep detailed guidance practical for draft generation.

## 中文

RepoRoar 是一个面向开源维护者的 skill：它会读取已有 GitHub 仓库，理解项目定位，挖掘值得宣传的亮点，选择适合的平台，并生成可由人工审核的平台化推广草稿。

大多数开源项目发布时悄无声息。RepoRoar 帮你的仓库开口说话。

RepoRoar 只生成可审核草稿；它不会自动发帖、刷社区，或操纵互动数据。

### 它能做什么

RepoRoar 会把仓库转成一个本地 `promo-kit/`：

- 项目定位与 tagline 选项
- 基于仓库信息挖掘的宣传亮点
- 面向 X / Twitter、知乎、B站、抖音、小红书、Reddit、YouTube 的平台适配评分
- 只为推荐平台生成草稿
- 证据、宣传说法与发布风险检查

### 它和普通 GPT 的区别

普通 GPT 通常根据用户粘贴的内容直接写文案，容易写得泛、推荐平台过多、忽略平台适配，也可能生成仓库证据无法支撑的宣传说法。

RepoRoar 的重点不是“写几段文案”，而是建立一套推广流程：系统化读仓库、找真实宣传信号、先用平台描述评分、再只打开入选平台的详细文档，最后生成符合平台语境的草稿并标出风险。

### 支持平台

RepoRoar 支持：

- X / Twitter
- 知乎
- B站
- 抖音
- 小红书
- Reddit
- YouTube

GitHub 是输入来源，不作为推广平台。

### 仓库简介

```text
RepoRoar 可以把开源 GitHub 仓库转成可人工审核的推广包，包括项目定位、平台适配评分和平台化草稿。
```

### 安装

Skill 目录：

```text
skills/reporoar/
```

### 使用示例

对你的 agent 说：

```text
使用 $reporoar 为 https://github.com/user/repo 生成一套推广包。
```

### 输出结构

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

只有被推荐的平台才会生成对应草稿文件。

### 平台选择机制

RepoRoar 的平台选择采用渐进式读取：

1. 先读取仓库上下文。
2. 加载所有平台的精简 description。
3. 对所有支持平台打分。
4. 只打开入选平台的详细文档。
5. 生成对应平台的文案、视频脚本、截图建议等内容。

### 反垃圾与反操纵原则

RepoRoar 永远不会：

- 自动发帖
- 生成虚假用户证言
- 编造 benchmark 或使用人数
- 假装维护者是中立第三方
- 建议虚假评论、点赞、star 或投票操纵
- 建议群发、私信轰炸、规避封禁或平台滥用

RepoRoar 默认鼓励人工审核、透明自荐、平台原生表达、基于证据的宣传说法、诚实限制和真正有用的内容。

### 限制

RepoRoar 只能基于可读到的仓库信息做判断。如果 README 很薄、没有 demo、没有 examples、release 不清楚，它可能会建议先完善演示或说明，再进行大范围推广。平台规则和社区风格会变化，重要发布前仍应复查最新平台规范。

### 仓库结构

```text
RepoRoar-skill/
  README.md
  LICENSE
  skills/
    reporoar/
    SKILL.md
    agents/
    references/
      platforms/
    templates/
    scripts/
```

### 贡献

欢迎贡献。请保持反垃圾、反操纵的默认立场，并让运行时 skill 内容保持简洁。更新平台文档时，优先让 frontmatter 里的 `description` 更适合模型做平台选择，同时让正文指导能直接帮助生成文案、视频脚本、截图建议等产物。
