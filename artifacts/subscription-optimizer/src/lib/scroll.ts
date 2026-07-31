export function scrollToIdStart(id: string, extraOffset = 8, preferHeading = true) {
  const container = document.getElementById(id);
  if (!container) return;

  // Optionally prefer the first heading inside the section so the title itself aligns near top.
  // If preferHeading is false, we instead scroll to the section's top edge.
  let el: HTMLElement | null = null;
  if (preferHeading) {
    el = (container.querySelector('h1, h2, h3, h4, h5, h6') as HTMLElement) || null;
  }
  if (!el) el = container as HTMLElement;

  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 0;

  const rect = el.getBoundingClientRect();
  const top = Math.round(rect.top + window.scrollY - headerHeight - extraOffset);
  window.scrollTo({ top, behavior: 'smooth' });
}

export default scrollToIdStart;
