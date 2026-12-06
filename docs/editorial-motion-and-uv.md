# Editorial pages: depth, motion and UV ink

The eleven `EditorialPage` routes and the `/guides` index share the Cave's visual language without moving the reading column. Their text, links, prices and metadata remain in the prerendered HTML.

## Components

- `EditorialScene` supplies twelve route-specific collages. Four motifs (cassette, audio tracks, record and notebook) sit on separate CSS depth planes. The entire scene is decorative and hidden from assistive technology.
- `EditorialAtmosphere` supplies the animation control, parallax paint, hero signature, reading interlude and final invitation.
- `EditorialUVNote` supplies three incidental inscriptions per route: `hero`, `margin` and `footer`. Its normal marker and secret share a grid cell, so revealing a message does not resize the page. Keep these notes outside transformed ancestors. The shared UV viewport helper fits messages within the mobile viewport and around the fixed navigation and effects controls.
- `UVPaintSplash` is shared with Studio, Contact and Booking. It renders the existing paint asset normally and overlays a blue/green fluorescent version only inside the active UV beam. Both copies request the same responsive image URL.

## Motion ownership

The outer page uses `useAmbientMotion({ paused })` and a stable inner wrapper uses `useStudioMotion({ paused, mobileParallax: true })`. The ambient hook observes visible zones and controls CSS animation play state. The motion hook schedules one frame in response to scroll or mouse events; it has no idle rendering loop.

The mobile option enables bounded scroll translation, with a smaller range than desktop. Pointer tilt still requires a mouse and a fine-pointer desktop media query. It does not capture touch gestures or change the existing 500 ms torch gesture.

Pause, reduced-motion preferences, data-saving mode and document visibility stop the relevant effects. Content is visible before JavaScript runs, and keyboard focus reveals any section that has not yet entered the viewport.

## Painting beneath the beam

Keep `.uv-paint-splash` and its mask aligned to the viewport axes. A parent can translate for parallax. Put fixed rotation in `--paint-rotation` and animate both `.uv-paint-splash__image` copies inside the mask. Do not rotate the mask wrapper or add a hue filter to a shared ancestor.

Available variables:

```css
--paint-rotation: -12deg;
--paint-base-filter: hue-rotate(34deg);
--paint-opacity-base: .35;
--paint-opacity-uv: 1;
```

The normal image can therefore stay quiet in a background while its fluorescent ink remains vivid. The SVG color matrix preserves texture and alpha, and its React `useId` identifier is stable across prerendering and hydration.

When a depth translation changes, `useStudioMotion` emits `studio:motion-updated` after its style writes. Active UV masks schedule a final geometry read, which keeps a stationary beam aligned after scrolling or pausing. This listener is removed when UV is inactive; it does not run a continuous animation loop.

## Adding an editorial route

Add the content and SEO registration through the existing workflow, then add its theme in `EditorialScene` and three messages in `EditorialUVNote`. Keep important information visible normally; secrets are atmospheric details. Never add the private studio address to artwork, hidden copy or structured data.

Check the page at 320 px, a tablet width and desktop. Verify the scene and reading copy, UV message bounds, fluorescent paint under and outside the beam, pause/reduced-motion behavior, and navigation to another editorial route. A short swipe must scroll; a stationary press longer than 500 ms followed by a drag must move the torch without scrolling.
