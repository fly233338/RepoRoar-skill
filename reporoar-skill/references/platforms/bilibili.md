---
id: bilibili
name: Bilibili
description: Use Bilibili when the repository can be taught or demonstrated through screen recording, setup walkthrough, workflow demo, or a longer Chinese technical explanation with clear viewer payoff. Best for developer tools, AI tools, self-hosted projects, visual apps, terminal/browser workflows, and projects that can sustain a useful 3-8 minute tutorial.
outputs:
  - video_title_options
  - video_outline
  - screen_recording_shot_list
  - tutorial_script
  - thumbnail_copy
  - chapter_structure
---

# Bilibili

## What To Make

- Create a 3-8 minute tutorial or demo script.
- Generate a shot list for screen recording: repo page, install, first run, core workflow, result, limitations.
- Write title options that state type, action, and payoff.
- Write thumbnail copy with one clear visual subject and few words.
- Add chapters when the video is longer than a quick demo.

## Video Structure

1. 0:00-0:20: State what the viewer will learn or build.
2. 0:20-1:00: Show the final result first.
3. 1:00-3:00: Walk through setup or key usage.
4. 3:00-6:00: Explain the most interesting workflow or implementation idea.
5. Final: summarize who should try it and what to watch out for.

## Screenshot And Recording Guidance

- Use a clean desktop, readable font, and deliberate cursor movement.
- Show the output early, then explain how to reproduce it.
- Capture terminal commands only when they help the viewer act.
- Prefer a real example repo or dataset over a generic placeholder.

## Copywriting Rules

- Tutorial-first, concrete, and friendly.
- Let the video feel like a useful UP主 walkthrough, not a launch ad.
- Put important keywords near the front of the title.
- Keep thumbnail text short and visually legible.

## Bad Fits

- Pure libraries with no demo path, no tutorial angle, and no visible workflow.
- Repos that require too much private context to explain.
- Projects where the only possible video is a static README reading.

## Publishing Risks

- Avoid low-effort reposting, copied materials, unclear audio, tiny text, and misleading cover/title combinations.
- Do not ask for engagement in a way that overwhelms the tutorial.

## Sources

- https://activity.hdslb.com/blackboard/static/pdf/20200331.pdf
- https://member.bilibili.com/studio/convention/content?index=3-1&navhide=1
