# Output Contract

Create a local `promo-kit/` folder. Generate selected platform draft files only for platforms that were recommended.

## Required Tree

```text
promo-kit/
  01-positioning.md
  02-promo-signals.md
  03-platform-fit.md
  04-evidence-and-risk.md
  selected-platforms/
    <selected-platform>.md
```

Valid platform slugs:

- `x-twitter`
- `zhihu`
- `bilibili`
- `douyin`
- `xiaohongshu`
- `reddit`
- `youtube`

## 01-positioning.md

```md
# Project Positioning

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
```

## 02-promo-signals.md

```md
# Promotional Signals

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
```

## 03-platform-fit.md

```md
# Platform Fit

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
```

## Selected Platform Draft

```md
# <Platform> Draft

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
```

## 04-evidence-and-risk.md

```md
# Evidence and Risk Check

## Claims supported by repository evidence

## Claims that need manual verification

## Claims to avoid

## Possible exaggerations

## Platform-specific risks

## Final review checklist
```

## Final Review Rules

- Major claims must cite repository evidence.
- Unsupported superlatives must be removed or converted to softer claims.
- Drafts must disclose maintainer involvement when relevant.
- Low-fit platforms should remain in `03-platform-fit.md`, not in `selected-platforms/`.
