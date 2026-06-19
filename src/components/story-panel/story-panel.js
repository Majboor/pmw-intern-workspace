// story-panel/ — the narrative side panel: the heritage story of the place.
// Owns: rendering ordered story "chapters" and reacting to hotspot opens.
// Intern task surface: chapter content, layout, deep-linking a hotspot->chapter.
export class StoryPanel {
  constructor(rootEl) {
    this.root = rootEl;
  }

  render(story) {
    this.story = story || [];
    this.root.innerHTML =
      `<h2 class="sp-title">The Story</h2>` +
      this.story
        .map(
          (c, i) => `
        <article class="sp-chapter" id="chapter-${c.id || i}">
          <h3>${c.heading}</h3>
          <p>${c.body}</p>
        </article>`
        )
        .join("");
  }

  /** Called when a hotspot is opened; scrolls to / flashes the linked chapter. */
  focus(spot) {
    const target = this.root.querySelector(`#chapter-${spot.chapter ?? spot.id}`);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.add("is-active");
    setTimeout(() => target.classList.remove("is-active"), 1600);
  }
}
