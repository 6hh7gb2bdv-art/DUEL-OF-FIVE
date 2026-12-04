# DUEL OF FIVE — Design system

**Status:** v1.0 — reference-driven specification  
**Scope:** visual language and responsive UI foundations. This document does not redefine game rules.

## 1. Art direction

The product combines two distinct visual layers:

1. **Element mascots:** small glossy, translucent, gel-like blob creatures. All five use the same base silhouette, proportions, face placement and material treatment. Element identity comes from color and restrained surface accents, not from changing the body shape.
2. **Fluffy interface:** soft, tactile, high-pile textile surfaces inspired by the supplied purple, magenta, burgundy and cream widget references. Components look padded and touchable, with rounded geometry, visible fiber edges, soft highlights and deep ambient shadows.

The result should feel playful, tactile and polished—not like a literal copy of iOS Control Center. Do not copy iOS icons, labels, layout, or system UI.

### Visual hierarchy

- Mascot = character and emotional identity.
- Fluffy tile = primary interaction surface.
- Long fluffy panel = grouped information or action.
- Flat/dark surface = structural background and readable content area.
- Glow = reserved for selected, active, or important states.

Do not apply fur texture to every pixel. Keep text areas calm and readable. Prefer a few high-quality fluffy surfaces over a screen filled entirely with noise.

## 2. Mascot system

### Shared base model

All five elements must use:
- One shared blob silhouette and scale.
- Rounded, slightly asymmetrical gel body, softly flattened at the bottom.
- Two vertically oriented luminous oval eyes, with matching placement and proportions.
- Glossy/translucent material, internal color gradients, soft specular highlights and subtle subsurface glow.
- No limbs by default.
- Same camera angle, lighting direction, framing, and shadow footprint across the five assets.

The uploaded orange blob is the base reference for silhouette, eye shape and gel material. The multi-blob reference establishes that elemental variants may have small surface accents. Those accents must remain restrained and must not alter the shared base silhouette.

### Element palette

| ID | Name | Base | Highlight | Shadow | Accent |
|---|---|---|---|---|---|
| ignis | Ignis / Fire | #F47718 | #FFD34E | #A83212 | warm amber |
| aqua | Aqua / Water | #32B9E8 | #D9F7FF | #17618D | ice blue |
| terra | Terra / Earth | #92715B | #D7B89A | #46362F | stone/ochre |
| fulgur | Fulgur / Lightning | #8B55D7 | #F4D6FF | #402078 | electric lavender |
| sylva | Sylva / Nature | #58A96D | #D6F4A8 | #24563D | leaf green |

Note: the palette is an initial implementation palette and may be tuned against the final rendered assets. Fulgur is violet, Sylva green, Terra earth-brown, Aqua blue, Ignis orange. Never encode game state using color alone; add names, icons or accessible labels.

### Asset requirements

Preferred delivery:
- Five transparent PNG or WebP files.
- Same dimensions and visual scale.
- 3D-rendered or painted gel appearance; no emoji substitutes in production.
- Transparent background, with no baked-in UI.
- Provide neutral, selected, and result/celebration poses only if an actual pose variation is required. The initial prototype needs one base pose per element.
- Use lossless or high-quality export; optimize file size without destroying transparency or highlights.

Asset naming:
`mascot-ignis.webp`, `mascot-aqua.webp`, `mascot-terra.webp`, `mascot-fulgur.webp`, `mascot-sylva.webp`.

## 3. Color tokens

### Core interface

| Token | Hex | Usage |
|---|---|---|
| --color-bg | #16091F | global page background |
| --color-bg-raised | #24102F | raised structural surfaces |
| --color-surface | #321341 | default panel backing |
| --color-surface-strong | #46165D | high-emphasis panel |
| --color-plum | #6D238B | primary purple |
| --color-violet | #922BC3 | active purple |
| --color-magenta | #C12A91 | accent |
| --color-pink | #E9A0D5 | soft highlight |
| --color-lilac | #DCC4F2 | secondary highlight |
| --color-cream | #FFF4E8 | light fluffy surface |
| --color-text | #FFF9FF | primary text |
| --color-text-muted | #D7C2E0 | secondary text |
| --color-text-dark | #311A36 | text on cream surfaces |
| --color-success | #73D69A | success |
| --color-warning | #FFD166 | warning |
| --color-danger | #FF6B79 | error / destructive |

### Background treatment

- Use a deep plum-to-black gradient with restrained violet or magenta ambient light.
- Ambient light may be radial and positioned behind major content groups.
- Avoid high-frequency animated backgrounds.
- Ensure foreground contrast remains stable on mobile OLED displays.

### Element colors

Use the mascot palette for element identity. UI chips may use toned-down variants, but must preserve a recognizable relationship to their mascot.

## 4. Typography

Use system fonts initially to avoid external font loading and keep the first build free:
- Primary: `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Display headings: same family, weight 750–850, slight negative tracking.
- Body: weight 400–500.
- Buttons and compact labels: weight 650–750.
- Numeric scores: tabular numerals.

Scale:
- Display / hero: clamp(2rem, 5vw, 3.25rem).
- Page title: 1.5–2rem.
- Section title: 1.125–1.375rem.
- Body: 0.9375–1rem.
- Supporting text: 0.8125–0.875rem.
- Small metadata: minimum 0.75rem; avoid smaller text for essential content.

Line heights:
- Headings 1.1–1.2.
- Body 1.45–1.6.
- Button labels 1.0–1.2.

Do not put long paragraphs directly over a textured fur surface. Put text in a smooth inset or overlay with sufficient contrast.

## 5. Fluffy component language

### Texture and material

The fluffy look should communicate soft high-pile fabric:
- Visible fiber fringe at outer edges.
- Dense soft pile, not sharp spikes.
- Gentle inner shading and broad highlights.
- Rounded, padded geometry.
- Deep but diffuse drop shadow to lift the tile from the background.
- Optional subtle fabric direction, kept low contrast.

Use CSS gradients, layered shadows and pseudo-elements for structural placeholders. Do not claim a CSS approximation is equivalent to final fur artwork. For final high-fidelity tiles, use optimized texture assets or a controlled texture-generation pipeline.

### Component families

**FluffyIconButton**
- Near-square, circular or rounded-square silhouette.
- Icon centered, no unnecessary text.
- Used for compact actions (settings, profile, back, sound).
- Icon size: 20–24 px desktop, 22–26 px mobile.

**FluffyActionButton**
- Pill or rounded rectangle.
- One clear action label.
- Primary state uses violet/magenta plush surface; secondary uses cream/lilac.
- Minimum interactive height: 48 px.

**FluffyCard**
- Rounded rectangle with padded interior.
- Used for player profile, match summary and statistics.
- Text content should sit on a clean inset, not on visually noisy texture.

**FluffyPanel**
- Long rounded surface, similar to the wide widget references.
- Used for matchmaking, status, result banners and grouped controls.

**MascotTile**
- Mascot centered with an element label beneath or beside it.
- Soft colored halo matching the element.
- Same tile size and layout for all elements.

**ScorePill**
- Compact, smooth pill with large tabular number and small label.

**StatusChip**
- Small rounded capsule with text and optional icon.
- Never color-only; status must be named.

### Texture intensity

- Primary action: medium/high texture.
- Secondary action: medium texture.
- Information card: low texture or smooth inset.
- Disabled state: visibly muted, never fuzzy enough to harm text legibility.
- Selected state: brighter edge, controlled glow and slight scale increase (max 1.03).
- Avoid excessive bloom or large permanent glows.

## 6. Shape, spacing and elevation

### Shape tokens

- --radius-sm: 12px
- --radius-md: 18px
- --radius-lg: 24px
- --radius-xl: 30px
- --radius-pill: 999px

### Spacing scale

Use 4 px base scale:
- 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px.

### Shadows

- Low: 0 4px 12px rgba(0,0,0,.18)
- Medium: 0 10px 24px rgba(0,0,0,.28)
- High: 0 18px 40px rgba(0,0,0,.36)
- Fur edge highlight should be subtle and should not replace keyboard focus rings.

## 7. Interaction states

Every interactive component must support:

- Default: texture visible, shadow moderate.
- Hover (mouse only): translateY(-1px), slight luminance increase.
- Pressed: scale(0.98), reduced shadow, no long transition.
- Focus-visible: clear 2–3 px high-contrast outline with offset; never rely only on glow.
- Selected: element-colored border/halo and small scale increase.
- Disabled: reduced saturation/opacity, no hover animation, cursor and semantics disabled.
- Loading: stable dimensions, spinner or progress indicator, action prevented from duplicate submission.
- Error: explicit text plus icon; use danger token.
- Success: explicit text plus icon; use success token.

Motion:
- Standard transitions 140–220 ms.
- Small spring-like easing is acceptable for selection.
- Respect `prefers-reduced-motion`.
- Do not animate layout dimensions in a way that causes content jumps.
- Do not use motion to imply a match result before the server confirms it.

## 8. Responsive layout

### Mobile-first breakpoints

| Name | Range | Rules |
|---|---|---|
| xs | 320–359 px | one-column, compact padding, icon controls |
| sm | 360–479 px | primary target; 16 px page gutter |
| md | 480–767 px | centered narrow layout |
| lg | 768–1023 px | wider content, optional two-column panels |
| xl | 1024–1439 px | desktop composition, max-width container |
| 2xl | 1440 px+ | retain max width; do not stretch game controls |

### Mobile

- Page gutter: 16 px (12 px minimum at 320 px viewport).
- Main content maximum width: 520 px.
- Header height: 56–64 px.
- Primary button height: 48–56 px.
- Element selection grid: 5 equally sized tiles if labels remain readable; otherwise use horizontally scrollable row with all five visible where practical.
- Mascots should remain large enough to identify; avoid cropping.
- Touch target minimum: 44×44 px; prefer 48×48 px.
- No horizontal page scrolling.
- Respect safe areas for notched devices.
- Keep primary game action reachable with one thumb.

### Tablet

- Content width: 560–760 px.
- May use two-column player/status arrangement.
- Keep the main choice action visually dominant.

### Desktop

- Main app container: 960–1120 px maximum.
- Page gutter: 32–48 px.
- Game lobby can use a centered main panel with side information.
- Do not scale the mobile UI indiscriminately; use extra width for context, not oversized buttons.
- Keyboard navigation must be supported.

## 9. Accessibility and performance

- WCAG AA contrast target for all essential text.
- Element identity must be communicated by name and not only color.
- All controls must have accessible names.
- Keyboard focus must be visible.
- Reduced-motion preference must be respected.
- Avoid autoplay sound.
- Use responsive images with explicit width and height to prevent layout shift.
- Lazy-load non-critical decorative art.
- Prefer WebP/AVIF where supported, with safe fallback.
- Avoid loading large texture maps for off-screen components.
- Keep animations transform/opacity based where possible.

## 10. Design implementation rules

- Store design tokens centrally in CSS variables.
- Build reusable components, not isolated one-off styles.
- Keep gameplay logic separate from presentation.
- Keep element metadata in one typed source of truth (ID, label, colors, asset path).
- Do not embed the element matchup matrix in visual components.
- Do not introduce external paid UI kits.
- No external font or asset CDN dependency in the initial build.
- Do not use emoji as production mascots.
- Do not add a store, cosmetics system, wallet, payments, chat or social feed in the first build.

## 11. Reference interpretation

Supplied references are interpreted as follows:

1. Orange blob image: shared base creature silhouette, shiny gel material and luminous oval eyes.
2. Multi-element blob sheet: five variants should share the same visual grammar; element-specific details may vary subtly.
3. Element display scene: glossy 3D material, rounded forms, soft shadows and clean staging.
4. Burgundy fluffy home screen: cream-and-burgundy textile contrast, compact app tiles and a long widget panel.
5. Pink/magenta fluffy control panel: mixed circular and elongated fluffy controls, varied fur colors.
6. Purple fluffy control panel: purple/lilac palette, modular rounded tiles, soft ambient glow and compact iconography.

The references define an art direction, not a requirement to reproduce their exact screen layouts or third-party marks.

## 12. Acceptance checklist

- [ ] Five element mascots have the same silhouette and eye placement.
- [ ] Each mascot has distinct but coherent color identity.
- [ ] UI uses a consistent fluffy material language.
- [ ] Text remains readable on all surfaces.
- [ ] Buttons include focus, pressed, disabled and loading states.
- [ ] Mobile layout works at 320 px width.
- [ ] Desktop layout has a clear max-width composition.
- [ ] Reduced motion is respected.
- [ ] No paid asset or font dependency is introduced.
- [ ] Game rules and engine remain independent of styling.
