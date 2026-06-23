# Repository Reading Protocol

Use this protocol to understand a repository well enough to promote it without auditing all code.

## Intake Order

1. Repository metadata: name, owner, description, topics, stars if available, primary language, license, homepage.
2. README and project description.
3. Package and manifest files, such as `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `deno.json`, `requirements.txt`, `Dockerfile`, and CI workflows.
4. Docs and examples directories.
5. Demo, screenshot, media, asset, and benchmark directories.
6. Latest release and changelog if available.
7. Recent commits, pull requests, and issues if available.
8. Representative entry files only when the docs do not explain what the project does.

## Controlled Reading Rules

- Prefer lightweight GitHub API or raw-file fetching before full cloning.
- Clone only if needed, and use `git clone --depth=1`.
- Summarize file names before reading content in large repositories.
- Read high-signal files first: README, docs index, examples, manifests, changelog, release notes, demo captions, screenshots names, and CLI or app entrypoints.
- Do not read generated output, dependency folders, vendored code, build artifacts, lockfiles unless they are needed to infer ecosystem.
- Cap large files and record the cap in evidence notes.

## What To Learn

Answer these questions before writing promotion content:

- What does the project do?
- Who is it for?
- What pain point does it address?
- How do users install, run, or try it?
- What can be demonstrated visually or quickly?
- What changed recently?
- Which claims are directly supported by repository evidence?
- Which claims need maintainer verification?
- Which platforms fit the project and which do not?

## Low-Confidence Cases

If the repository lacks README clarity, examples, screenshots, release notes, or a usable demo, state the confidence problem clearly. Recommend the smallest improvement that would make promotion stronger, such as adding a GIF, quickstart, example, screenshot, or release note.
