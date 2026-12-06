type FitOffset = { x: number; y: number };

const offsets = new WeakMap<HTMLElement, FitOffset>();
const mobileQueries = new WeakMap<Window, MediaQueryList>();
const MARGIN = 16;
const MOBILE_QUERY = "(max-width: 767px), (pointer: coarse)";
const FIT_PROPERTIES = ["--uv-fit-x", "--uv-fit-y", "--uv-viewport-width", "--uv-viewport-height", "--uv-available-height"];

/** Fit a floating UV element without replacing its authored transform. */
export function fitUVToMobileViewport(element: HTMLElement): DOMRect {
  const view = element.ownerDocument.defaultView;
  if (!view) return element.getBoundingClientRect();

  let mobile = mobileQueries.get(view);
  if (!mobile) {
    mobile = view.matchMedia(MOBILE_QUERY);
    mobileQueries.set(view, mobile);
  }

  if (!mobile.matches) {
    for (const property of FIT_PROPERTIES) element.style.removeProperty(property);
    offsets.delete(element);
    return element.getBoundingClientRect();
  }

  const viewport = view.visualViewport;
  const viewportLeft = viewport?.offsetLeft ?? 0;
  const viewportTop = viewport?.offsetTop ?? 0;
  const width = viewport?.width || element.ownerDocument.documentElement.clientWidth || view.innerWidth;
  const height = viewport?.height || view.innerHeight;

  // Apply wrapping constraints before measuring, including a zoomed viewport.
  element.style.setProperty("--uv-viewport-width", `${width}px`);
  element.style.setProperty("--uv-viewport-height", `${height}px`);
  let rect = element.getBoundingClientRect();
  const previous = offsets.get(element) ?? { x: 0, y: 0 };
  const left = rect.left - previous.x;
  const right = left + rect.width;
  const safeLeft = viewportLeft + MARGIN;
  const safeRight = viewportLeft + width - MARGIN;
  let safeTop = viewportTop + MARGIN;
  let safeBottom = viewportTop + height - MARGIN;

  // CSS bounds the width. If an unshrinkable child still exceeds it, retain
  // the left edge rather than hiding the beginning of the message.
  const x = rect.width <= width - MARGIN * 2
    ? Math.max(safeLeft - left, Math.min(0, safeRight - right))
    : safeLeft - left;

  const visibleFixedRect = (selector: string): DOMRect | null => {
    const control = element.ownerDocument.querySelector<HTMLElement>(selector);
    if (!control) return null;
    const style = view.getComputedStyle(control);
    if ((style.position !== "fixed" && style.position !== "sticky") ||
      style.display === "none" || style.visibility !== "visible" || Number(style.opacity) === 0) return null;
    const bounds = control.getBoundingClientRect();
    return bounds.width > 0 && bounds.height > 0 &&
      bounds.right > viewportLeft && bounds.left < viewportLeft + width &&
      bounds.bottom > viewportTop && bounds.top < viewportTop + height ? bounds : null;
  };

  // The fixed header covers the page; the compact effects toolbar only covers
  // messages sharing its horizontal span after the viewport correction.
  const navigation = visibleFixedRect(".studio-nav");
  if (navigation) safeTop = Math.max(safeTop, navigation.bottom + MARGIN);
  const effects = visibleFixedRect(".studio-effects");
  if (effects && right + x > effects.left && left + x < effects.right) {
    safeBottom = Math.min(safeBottom, effects.top - MARGIN);
  }

  // The interactive auth panel consumes this limit and scrolls internally on
  // short/keyboard viewports. Its centered transform must be measured again.
  const availableHeight = `${Math.max(0, safeBottom - safeTop)}px`;
  if (element.style.getPropertyValue("--uv-available-height") !== availableHeight) {
    element.style.setProperty("--uv-available-height", availableHeight);
    rect = element.getBoundingClientRect();
  }
  const top = rect.top - previous.y;
  const bottom = top + rect.height;

  // Use the unadjusted page position: an earlier correction must not pin an
  // off-page secret to the screen. A focused form is the exception: keep the
  // control in view when the keyboard opens. Tall text stays page-scrollable.
  const intersectsVertically = bottom > viewportTop && top < viewportTop + height;
  const hasFocus = element.contains(element.ownerDocument.activeElement);
  const y = (intersectsVertically || hasFocus) && rect.height <= safeBottom - safeTop
    ? Math.max(safeTop - top, Math.min(0, safeBottom - bottom))
    : 0;

  element.style.setProperty("--uv-fit-x", `${x}px`);
  element.style.setProperty("--uv-fit-y", `${y}px`);
  offsets.set(element, { x, y });
  return element.getBoundingClientRect();
}
