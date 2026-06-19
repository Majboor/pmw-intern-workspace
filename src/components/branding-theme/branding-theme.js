// branding-theme/ — applies a place's visual identity to the whole experience.
// Owns: CSS custom properties (colour, accent, type) + viewer background colour.
// Intern task surface: theme tokens, presets per place, light/dark.
export class BrandingTheme {
  constructor(rootEl, viewer) {
    this.root = rootEl; // element to set CSS vars on (usually documentElement)
    this.viewer = viewer;
  }

  apply(theme = {}) {
    const t = Object.assign(
      {
        accent: "#d8a657", // warm gold
        ink: "#0b0f14", // deep ink
        teal: "#1f6f6b",
        paper: "#f4efe6",
        font: "'Fraunces', Georgia, serif",
      },
      theme
    );
    const s = this.root.style;
    s.setProperty("--accent", t.accent);
    s.setProperty("--ink", t.ink);
    s.setProperty("--teal", t.teal);
    s.setProperty("--paper", t.paper);
    s.setProperty("--brand-font", t.font);
    if (this.viewer && this.viewer.scene) {
      this.viewer.scene.background.set(t.ink);
      this.viewer.scene.fog.color.set(t.ink);
    }
    this.current = t;
    return t;
  }
}
