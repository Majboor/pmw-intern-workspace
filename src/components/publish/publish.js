// publish/ — produces the downloadable .PMW bundle and a publish summary.
// Owns: turning the wrapped manifest into a file + reporting the cohort bar.
// Intern task surface: publish checklist gating, filename, UNI vs SCH messaging.
export class Publish {
  constructor(buttonEl, statusEl) {
    this.button = buttonEl;
    this.status = statusEl;
  }

  attach(getPmw) {
    this.button.addEventListener("click", async () => {
      this.status.textContent = "Wrapping via engine…";
      try {
        const { manifest, pmwBlob, note } = await getPmw();
        const url = URL.createObjectURL(pmwBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${slug(manifest.title)}.pmw`;
        a.click();
        URL.revokeObjectURL(url);
        const bar = manifest.publish.bar === "UNI" ? "University" : "School";
        this.status.innerHTML = `Published draft <b>${manifest.title}.pmw</b> — ${bar} bar. <span class="muted">${note}</span>`;
      } catch (e) {
        this.status.textContent = `Publish failed: ${e.message}`;
      }
    });
  }
}
const slug = (s) =>
  (s || "world").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
