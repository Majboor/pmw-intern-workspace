# pmw-intern-workspace — the `.PMW` Showcase

The repo interns work in. It loads a **`.ply`** reconstruction and wraps it as an
explorable **`.PMW`** experience — a walkable, readable, hearable heritage world —
then lets you publish it. **It contains no secrets** (see
[`SHARING_AND_SECURITY.md`](SHARING_AND_SECURITY.md)); the proprietary engine lives in the
private `pmw-engine` repo and is reached only through `engine-client/`.

![Showcase screenshot](docs/screenshot-main.png)

## Run it locally
No build step. You only need a static server (ES modules + `fetch` need `http://`, not
`file://`):

```bash
python3 -m http.server 8099
# open http://localhost:8099/index.html
```

three.js is loaded from a CDN via the import map in `index.html`. The sample point cloud is
`samples/heritage_pavilion.ply` (30k coloured points, CC0).

## The components (one folder = one intern task surface)
| Component | Folder | Owns |
|---|---|---|
| **viewer** | `src/components/viewer/` | scene, camera, controls, the point cloud, render loop |
| **hotspots** | `src/components/hotspots/` | clickable annotations pinned to 3D positions |
| **story-panel** | `src/components/story-panel/` | the narrative chapters of the place |
| **audio-layer** | `src/components/audio-layer/` | the "hearable" world (WebAudio ambience) |
| **branding-theme** | `src/components/branding-theme/` | the place's visual identity (CSS tokens) |
| **pmw-wrapper** | `src/pmw-wrapper/` | assembles the experience and calls the engine |
| **publish** | `src/components/publish/` | produces the downloadable `.PMW` + publish summary |
| **engine-client** | `engine-client/` | the black-box boundary to `pmw-engine` (mock when offline) |

Each component is small and independent. An intern is assigned **one component** per task,
works on a branch, opens a PR, an educator reviews and merges. See
`../educator-resource-pack/tutorials/02-git-branch-pr-merge.html`.

## The experience config
`experience.json` is the data an intern edits to describe a place: title, the `.ply` URL,
theme tokens, hotspots, story chapters, audio. The components read from it.

## How "wrap as .PMW" works
`pmw-wrapper` hands the experience to `engine-client.wrapAsPMW()`. In production that hits
the private engine API and returns a signed `.PMW` bundle. Offline, it returns a **mock**
manifest (a versioned JSON bundle around the `.ply` + experience) so the demo runs with no
secrets. The footer shows `engine: mock` or `engine: live-api` accordingly.

## Contributing (interns)
1. Pick your assigned issue on the project board.
2. Branch: `git switch -c feat/<component>-<short>`.
3. Change **one** component; keep commits small with clear messages.
4. Open a PR using the template; attach a screenshot/GIF; link `Closes #<issue>`.
5. An educator (CODEOWNER) reviews and merges. The board moves your issue to **Done**.
