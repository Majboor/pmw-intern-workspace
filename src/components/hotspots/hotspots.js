// hotspots/ — clickable annotations pinned to 3D positions in the world.
// Owns: the hotspot data model + DOM markers that track the camera each frame.
// Intern task surface: add/edit hotspots, marker style, click behaviour.
import * as THREE from "three";

export class Hotspots {
  constructor(layerEl, viewer, onOpen) {
    this.layer = layerEl;
    this.viewer = viewer;
    this.onOpen = onOpen || (() => {});
    this.items = [];
    this.markers = [];
  }

  /** spots: [{id, title, body, pos:[x,y,z]}] */
  set(spots) {
    this.items = spots || [];
    this.layer.innerHTML = "";
    this.markers = this.items.map((s) => {
      const el = document.createElement("button");
      el.className = "pmw-hotspot";
      el.type = "button";
      el.setAttribute("aria-label", s.title);
      el.innerHTML = `<span class="dot"></span><span class="lbl">${s.title}</span>`;
      el.addEventListener("click", () => this.onOpen(s));
      this.layer.appendChild(el);
      return { el, vec: new THREE.Vector3(...s.pos) };
    });
    this.viewer.onFrame(() => this._track());
  }

  _track() {
    for (const m of this.markers) {
      const p = this.viewer.project(m.vec);
      m.el.style.transform = `translate(-50%,-50%) translate(${p.x}px,${p.y}px)`;
      m.el.style.opacity = p.visible ? "1" : "0";
      m.el.style.pointerEvents = p.visible ? "auto" : "none";
    }
  }
}
