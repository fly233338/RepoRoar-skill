# RepoRoar

Paste a GitHub repo. Get a promotion kit.

RepoRoar is a Codex skill for open-source maintainers who ship code but hate marketing.

It reads your repository, understands what the project does, finds what is worth promoting, chooses the best platforms, and generates platform-specific drafts for human review.

Most open-source projects ship silently.
RepoRoar helps your repo speak.

GPT writes copy.
RepoRoar studies your repo and builds a promotion workflow.

## What It Does

RepoRoar turns an existing open-source GitHub repository into a local `promo-kit/`:

- Project positioning and tagline options
- Promotional signals grounded in repository evidence
- Fit scoring for X / Twitter, Zhihu, Bilibili, Douyin, Xiaohongshu, Reddit, and YouTube
- Platform-specific drafts only for recommended platforms
- Evidence, claim, and publishing-risk review notes

RepoRoar generates reviewable drafts. It does not auto-post, spam communities, or manipulate engagement.

## Why Not Generic GPT?

Generic GPT usually writes copy from whatever text the user pasted. It often suggests too many platforms, misses platform fit, and may make claims that are not backed by repository evidence.

RepoRoar reads the repository systematically, identifies actual promotional signals, scores platform fit, selects only suitable platforms, uses a compact platform playbook, generates platform-native drafts, and flags unsupported claims before publishing.

## Supported Platforms

The MVP supports exactly:

- X / Twitter
- Zhihu
- Bilibili
- Douyin
- Xiaohongshu
- Reddit
- YouTube

GitHub is the input source, not an MVP promotion platform.

## Example Usage

Install or reference the nested skill folder:

```text
reporoar/
```

Then ask Codex:

```text
Use $reporoar to create a promotion kit for https://github.com/user/repo
```

For local development, the helper scripts can be run directly:

```powershell
node reporoar/scripts/collect-repo-context.js https://github.com/user/repo --out repo-context.json
node reporoar/scripts/export-promo-kit.js --init --out promo-kit --platforms x-twitter,reddit
```

## Output Tree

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

## Anti-Spam Policy

RepoRoar never:

- Auto-posts to platforms
- Generates fake testimonials
- Fabricates benchmarks or adoption numbers
- Pretends the maintainer is a neutral third party
- Suggests fake comments, upvotes, stars, or vote manipulation
- Suggests mass posting, mass DMs, ban evasion, or platform abuse

RepoRoar should always prefer human review, transparent self-promotion, platform-native tone, evidence-based claims, honest limitations, and useful content.

## Limitations

RepoRoar can only reason from available repository evidence. Repositories with thin README files, no demos, no examples, or unclear releases may receive a "not ready for broad promotion" recommendation. Platform norms change, so maintainers should re-check current platform guidance before publishing high-stakes campaigns.

## Repository Layout

```text
RepoRoar-skill/
  README.md
  LICENSE
  reporoar/
    SKILL.md
    agents/
    references/
    templates/
    scripts/
  examples/
    sample-promo-kit/
```

The installable Codex skill is the nested `reporoar/` folder.

## Contributing

Contributions are welcome. Keep changes evidence-oriented, anti-spam by default, and concise enough for runtime skill use. Platform playbook updates should cite current public sources and call out uncertainty when guidance cannot be verified.
