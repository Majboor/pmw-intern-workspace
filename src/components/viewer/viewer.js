// viewer/ — loads a .ply point cloud and renders it as an explorable world.
// Owns: scene, camera, orbit/fly controls, the point cloud, the render loop.
// Intern task surface: point size, background, auto-orbit, camera framing.
import * as THREE from "three";
import { PLYLoader } from "three/addons/loaders/PLYLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export class Viewer {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.opts = Object.assign(
      { pointSize: 0.045, background: "#0b0f14", autoOrbit: true },
      opts
    );
    this.onReady = opts.onReady || (() => {});
    this._init();
  }

  _init() {
    const w = this.canvas.clientWidth || 800;
    const h = this.canvas.clientHeight || 600;
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(w, h, false);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.opts.background);
    this.scene.fog = new THREE.FogExp2(this.opts.background, 0.012);

    this.camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 1000);
    this.camera.position.set(9, 6, 12);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.autoRotate = this.opts.autoOrbit;
    this.controls.autoRotateSpeed = 0.6;

    this.group = new THREE.Group();
    this.scene.add(this.group);

    addEventListener("resize", () => this._resize());
    this._animate();
  }

  /** Load a coloured or geometry-only .ply and centre it. */
  load(url) {
    return new Promise((resolve, reject) => {
      new PLYLoader().load(
        url,
        (geo) => {
          geo.computeBoundingBox();
          geo.center();
          const hasColor = !!geo.getAttribute("color");
          const mat = new THREE.PointsMaterial({
            size: this.opts.pointSize,
            vertexColors: hasColor,
            color: hasColor ? 0xffffff : 0x9fd3c7,
            sizeAttenuation: true,
          });
          const cloud = new THREE.Points(geo, mat);
          this.group.clear();
          this.group.add(cloud);
          this.cloud = cloud;
          const count = geo.getAttribute("position").count;
          this.onReady({ count, hasColor });
          resolve({ count, hasColor });
        },
        undefined,
        (err) => reject(err)
      );
    });
  }

  setPointSize(s) {
    if (this.cloud) this.cloud.material.size = s;
  }
  setAutoOrbit(on) {
    this.controls.autoRotate = on;
  }
  /** World-space -> screen px, so overlays (hotspots) can track the 3D scene. */
  project(vec3) {
    const v = vec3.clone().project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (v.x * 0.5 + 0.5) * rect.width,
      y: (-v.y * 0.5 + 0.5) * rect.height,
      visible: v.z < 1,
    };
  }

  _resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  _animate() {
    const loop = () => {
      this._raf = requestAnimationFrame(loop);
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      if (this._onFrame) this._onFrame();
    };
    loop();
  }
  onFrame(cb) {
    this._onFrame = cb;
  }
}
