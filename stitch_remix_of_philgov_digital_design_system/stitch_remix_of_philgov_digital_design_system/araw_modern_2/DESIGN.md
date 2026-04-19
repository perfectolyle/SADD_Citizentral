# Design System Specification: The Ethereal Professional

## 1. Overview & Creative North Star
The "Creative North Star" for this system is **The Digital Curator**. We are moving away from the rigid, boxed-in layouts of traditional SaaS and moving toward an editorial, high-end experience. This system balances the authoritative weight of Deep Blue with the kinetic energy of Teal, wrapped in a sophisticated dark-slate atmosphere.

To achieve a premium feel, we embrace **Atmospheric Depth**. This means breaking the standard 12-column "box" look by utilizing intentional asymmetry, generous negative space, and a rejection of structural lines in favor of tonal layering.

## 2. Colors: Tonal Atmosphere
The palette is rooted in a deep, nocturnal base that allows our primary and secondary accents to shimmer like light on water.

### Surface Hierarchy & Nesting
To move beyond a "flat" interface, we utilize the **Surface Tiers** to create physical presence. 
*   **The Layering Principle:** Treat the UI as stacked sheets of glass. An inner container should not be outlined; it should be distinguished by shifting to a higher surface tier. 
*   *Example:* Place a `surface-container-highest` (#2d3449) card atop a `surface-container-low` (#131b2e) section. The contrast is felt, not seen.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Boundaries must be defined solely through background color shifts or the 8pt spacing grid. 100% opaque borders are forbidden as they "choke" the typography.

### The "Glass & Gradient" Rule
For hero sections and primary CTAs, do not use flat hex codes. 
*   **Signature Textures:** Use a subtle linear gradient (135°) from `primary` (#b6c4ff) to `primary_container` (#1e3a8a) for high-impact elements.
*   **Glassmorphism:** For floating navigation or modals, use `surface` at 70% opacity with a `20px` backdrop-blur. This allows the background teal and blue accents to bleed through, softening the interface.

## 3. Typography: Editorial Authority
We use **Inter** not as a utility font, but as a brand signifier. The hierarchy is designed to create a rhythmic flow across the page.

*   **Display (lg/md/sm):** These are your "hooks." Use `display-lg` (3.5rem) with tighter letter-spacing (-0.02em) to create an aggressive, modern editorial look.
*   **Headlines & Titles:** Use `headline-lg` (2rem) for section entries. Ensure headline-to-body ratios are dramatic; small headers feel "default," large headers feel "designed."
*   **Body (lg/md/sm):** Optimized for readability. Use `body-lg` (1rem) for lead paragraphs to maintain the premium feel.
*   **Labels:** Use sparingly. These should be `on-surface-variant` (#c5c5d3) to remain secondary to the actual data.

## 4. Elevation & Depth
In this system, elevation is a product of light and tone, not drop-shadow presets.

*   **Ambient Shadows:** If an element must float (e.g., a dropdown), use a shadow with a `48px` blur and `8%` opacity. The shadow color must be a tinted version of `on-surface` (#dae2fd), never pure black. This creates a natural "glow" rather than a dirty smudge.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` (#444651) at **20% opacity**. It should be a suggestion of a boundary, not a fence.
*   **Tonal Lift:** 
    *   **Level 0 (Base):** `surface` (#0b1326)
    *   **Level 1 (Section):** `surface-container-low` (#131b2e)
    *   **Level 2 (Card):** `surface-container-high` (#222a3d)

## 5. Components

### Buttons
*   **Primary:** A gradient from `primary` to `primary_container`. Text should be `on_primary` (#05297a). Use `md` (0.375rem) corner radius.
*   **Secondary:** `secondary_container` (#04b4a2) with `on_secondary` (#003731).
*   **Tertiary (Ghost):** No background. Use `primary` text. On hover, apply a `surface-bright` (#31394d) subtle background shift.

### Input Fields
*   **Base:** Background `surface-container-lowest` (#060e20). 
*   **State:** No bottom line. Use a `Ghost Border` (outline-variant at 20%). On focus, the border opacity increases to 100% using the `secondary` teal (#4fdbc8).

### Cards & Lists
*   **The No-Divider Rule:** Forbid the use of 1px divider lines between list items. Instead, use an 8pt or 16pt vertical gap.
*   **Interaction:** On hover, a card should transition from `surface-container-high` to `surface-container-highest`.

### Signature Component: The "Glass Header"
A persistent navigation bar using `surface` at 60% opacity, a 32px backdrop blur, and a single `outline-variant` (10% opacity) line at the very bottom.

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts. Let a headline hang over the edge of a container.
*   **Do** use the `secondary` teal (#4fdbc8) for success states and interactive "sparks."
*   **Do** leverage the 8pt grid strictly for spacing but loosely for visual alignment to create "breathing room."

### Don’t
*   **Don't** use pure black (#000000) or pure white (#FFFFFF). Use the tokens.
*   **Don't** use standard shadows. If it looks like a default Material Design shadow, it is wrong. 
*   **Don't** crowd the interface. If you are unsure, add 16pt of space. Professionalism is found in the "void."