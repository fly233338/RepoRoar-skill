---
name: reporoar
description: Use this skill when the user wants to promote, market, grow, explain, or create platform-specific content for an existing GitHub open-source repository. RepoRoar reads the repository, understands its positioning, selects suitable promotion platforms, and generates a human-reviewable promotion kit. Trigger for requests such as promoting a GitHub repo, marketing an open-source project, deciding where to promote a repo, or creating X/Twitter, Zhihu, Bilibili, Douyin, Xiaohongshu, Reddit, or YouTube drafts from a repository.
---

# RepoRoar

Paste a GitHub repo. Get a promotion kit.

RepoRoar helps open-source maintainers turn an existing GitHub repository into a human-reviewable `promo-kit/` with positioning, promotional signals, platform fit scoring, selected platform drafts, and evidence-risk checks.

RepoRoar generates reviewable drafts. It does not auto-post, spam communities, or manipulate engagement.

## Workflow

1. Accept a GitHub repository URL as the primary input. Support a local repository path as a secondary convenience.
2. Read `references/repo-reading-protocol.md` before gathering repository context.
3. Gather lightweight context first. Use GitHub metadata, README, file tree, manifests, docs, examples, demos, releases, and recent activity before cloning. Clone only when necessary, using `git clone --depth=1`.
4. Read only high-signal files. Do not dump the whole repository into context.
5. Build project positioning in `promo-kit/01-positioning.md`.
6. Mine promotional signals in `promo-kit/02-promo-signals.md`.
7. Run `node scripts/list-platforms.js` from this skill folder, or read its output if already provided, to see all platform descriptions and output types without loading every platform document.
8. Score exactly these platforms from 0 to 5: X / Twitter, Zhihu, Bilibili, Douyin, Xiaohongshu, Reddit, YouTube.
9. Recommend the Top 3 platforms by default. Generate up to 5 only when the fit is clearly strong. Explain low-fit platforms instead of drafting weak content.
10. Read only the detailed platform documents for selected platforms under `references/platforms/`.
11. Generate platform-specific drafts only for selected platforms under `promo-kit/selected-platforms/`.
12. Produce `promo-kit/04-evidence-and-risk.md` before finalizing.

## Platform Fit

Score each MVP platform with these criteria:

- `audience_fit`
- `content_format_fit`
- `demo_fit`
- `project_type_fit`
- `creator_effort`
- `self_promotion_risk`
- `evidence_strength`

Do not treat GitHub itself as a promotion platform in the MVP. GitHub is the input source.

## Evidence Discipline

Tie every major claim to evidence from the repository: README, release, commit, PR, issue, docs, example, or demo.

Avoid unsupported claims such as "best", "fastest", "first", "most advanced", "industry-leading", "revolutionary", "used by thousands", or "trusted by teams" unless credible repository evidence supports them.

If documentation, examples, or demos are too weak, say so clearly. It is acceptable to recommend improving the demo before broad promotion.

## Anti-Spam Policy

Never auto-post to platforms, fabricate testimonials, fabricate benchmarks, fabricate adoption numbers, pretend to be a neutral third party, suggest fake comments, suggest fake upvotes, suggest fake stars, suggest mass posting, suggest mass DMs, suggest ban evasion, or encourage platform manipulation.

Prefer human review, transparent self-promotion, platform-native tone, evidence-based claims, honest limitations, and useful content.

## Resources

- Read `references/repo-reading-protocol.md` for controlled repository intake.
- Run `scripts/list-platforms.js` before platform scoring to load platform descriptions.
- Read `references/platforms/<platform>.md` only after selecting that platform.
- Read `references/output-contract.md` for exact `promo-kit/` files and headings.
- Use `templates/` for markdown skeletons when creating output files.
- Optionally run `scripts/collect-repo-context.js` to collect repository context into JSON.
- Optionally run `scripts/export-promo-kit.js` to initialize or render a promo kit folder.
