// pmw-wrapper/ — orchestrates a .ply + experience config into a .PMW.
// This is the ONLY component that talks to the engine (via engine-client).
// Interns assemble the experience here; they never see engine internals.
import { wrapAsPMW, engineMode } from "../../../engine-client/index.js";

export class PMWWrapper {
  constructor(experience) {
    this.experience = experience; // {title, plyUrl, theme, hotspots, story, audio, bar}
  }

  setPointCount(n) {
    this.experience.pointCount = n;
  }

  mode() {
    return engineMode(); // "live-api" | "mock"
  }

  /** Returns {manifest, pmwBlob, note}. */
  async build() {
    return wrapAsPMW(this.experience);
  }
}
