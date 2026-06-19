# Sharing & Security — why the secret is safe

Read this once. It explains, in plain terms, how interns can build on the
`.PMW` platform **without ever getting the company's proprietary engine**.

## The honest constraint
On GitHub, **anyone who can read a repo can clone it** (and download a zip).
There is no setting that grants read access *and* blocks download. So we do **not**
try to "lock" a repo that contains secrets. Instead:

> **We keep the secret out of the repo interns can touch.**

That is the only robust protection. Everything else (web-editor-only workflows,
Codespaces) is *friction*, not a guarantee.

## Two repos, one boundary

```
┌─────────────────────────────┐        black-box boundary        ┌──────────────────────────────┐
│  pmw-engine  (PRIVATE)      │   API call / prebuilt package    │  pmw-intern-workspace (PUBLIC) │
│  • proprietary reconstruct  │ ───────────────────────────────▶ │  • showcase + components only  │
│  • the real wrapping engine │   engine-client is the ONLY      │  • engine-client (thin client) │
│  • SECRETS LIVE HERE        │   thing the workspace imports    │  • NO secrets — safe to clone  │
│  • interns: NO access       │                                  │  • interns work here, freely   │
└─────────────────────────────┘                                  └──────────────────────────────┘
```

- **`pmw-engine` (private).** The reconstruction/wrapping engine. Interns get **no
  access**. It publishes only a **black-box interface**: either a hosted **API endpoint**
  (scoped token, rate-limited) or a **prebuilt private package/artifact** that CI installs
  at build time. In this showcase, `pmw-engine` contains a **clearly-labelled MOCK** — never
  real secrets — so the whole thing is safe to demonstrate.
- **`pmw-intern-workspace` (this repo).** A clean scaffold + the showcase/component code.
  It consumes the engine through `engine-client/`, which calls the API (or falls back to a
  local mock when no token is present). There is nothing secret here, so interns can clone
  it freely.

## Where the line is drawn in this repo
- `engine-client/index.js` — the **only** file that talks to the engine. In production it
  POSTs to `${PMW_ENGINE_API}/v1/wrap` with a scoped bearer token. With no token it returns
  a **mock** manifest so the demo runs offline. Interns can read this client; it contains no
  engine logic.
- `src/pmw-wrapper/wrapper.js` — the only component that imports `engine-client`. Everything
  else (viewer, hotspots, story, audio, branding, publish) is pure front-end an intern owns.

## Extra friction for younger students (optional, not a guarantee)
Have interns work in the **GitHub web editor** or **Codespaces** (browser) rather than
cloning locally. This reduces casual copying of the *workspace*. It does **not** protect the
engine — the engine is protected only by living in `pmw-engine`, which they can't read.

## Protecting `main` (process integrity, not secrecy)
`pmw-intern-workspace` `main` is branch-protected: no direct pushes, PR required, **1
educator review via CODEOWNERS**, and status checks (build/lint) must pass. This keeps the
shared build clean while interns each work on their own component branch.

## If you remember one thing
The engine is safe because **it is not in the repo interns clone** — not because of any
download-blocking trick. Keep it that way: never paste engine source or a real engine token
into `pmw-intern-workspace`.
