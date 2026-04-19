# Design System Strategy: The Civic Architect

## 1. Overview & Creative North Star: "The Civic Architect"
This design system moves away from the traditional, heavy-handed "bureaucratic blue" often seen in public sector digital products. Instead, it adopts the philosophy of **The Civic Architect**: an experience rooted in transparency, monumental clarity, and architectural grace. 

We are building a digital infrastructure for the Philippines that feels as stable as stone but as light as glass. We achieve this by rejecting "template" layouts in favor of editorial precision. By utilizing intentional asymmetry, expansive white space, and high-contrast typography, we transform mundane government transactions into a premium, dignified service experience. 

The goal is not just "usability"—it is to instill a sense of national pride and trust through world-class digital craftsmanship.

---

## 2. Colors: Tonal Depth vs. Flat Surfaces
This system utilizes a sophisticated Material-based palette to create hierarchy without clutter. We move beyond "blue boxes" to a world of layered light.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section off content. Boundaries must be defined solely through background color shifts.
*   **Example:** A `surface-container-low` section sitting directly on a `surface` background.
*   **Purpose:** To eliminate visual noise and create a seamless, high-end "Editorial" flow.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine vellum.
*   **Surface (Base):** `#f9f9ff` – The canvas.
*   **Surface-Container-Low:** `#f1f3ff` – Used for large secondary content blocks.
*   **Surface-Container-Highest:** `#dce2f7` – Used for active, high-priority interactive zones.
*   **Surface-Container-Lowest:** `#ffffff` – Reserved for the primary "Active" card or focused task area, creating a natural "lift" from the base background.

### The Glass & Gradient Rule
To prevent the platform from feeling "stale," utilize Glassmorphism for floating UI elements (like persistent navigation headers or action bars).
*   **Tokens:** Use `surface` at 80% opacity with a `24px` backdrop-blur.
*   **Signature Textures:** Apply a subtle linear gradient (from `primary` #00236f to `primary_container` #1e3a8a) for Hero CTA backgrounds. This adds "soul" and depth that flat hex codes cannot achieve.

---

## 3. Typography: Editorial Authority
We use **Inter** as our workhorse, but we treat it with the spacing of a luxury magazine.

*   **Display Scale (The Statement):** Use `display-lg` (3.5rem) for welcoming citizens. Use tight letter-spacing (-0.02em) to give it a "hewn" look.
*   **Headline Scale (The Anchor):** `headline-lg` (2rem) and `headline-md` (1.75rem) must have generous line-heights (1.4) to ensure readability for all demographics.
*   **The Narrative Contrast:** Pair a `headline-lg` (Bold) with a `body-lg` (Regular) in `on_surface_variant` (#444651). This high-contrast tonal shift between header and body creates a clear editorial hierarchy.
*   **Label Precision:** `label-sm` (0.6875rem) should be used for metadata and tiny eyebrow headers, always in All-Caps with +0.05em tracking to maintain WCAG legibility at small sizes.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are largely replaced by **Tonal Layering**. We communicate "upward" movement through color, not just shadow.

*   **The Layering Principle:** To lift a component, move it to a "higher" surface token. A card on a `surface` background should be `surface-container-lowest`. 
*   **Ambient Shadows:** When a Modal or Dropdown *must* float, use a "Cloud Shadow":
    *   **Value:** `0px 12px 32px rgba(20, 27, 43, 0.06)`
    *   **Logic:** The shadow color is a 6% opacity version of `on_surface`, creating a natural ambient occlusion rather than a "dirty" grey smudge.
*   **The Ghost Border:** If a container requires a boundary (e.g., in high-density data tables), use a 1px border of `outline_variant` at **20% opacity**. It should be felt, not seen.

---

## 5. Components: Architectural Primitives

### Buttons
*   **Primary:** Solid `primary` (#00236f) with `on_primary` (#ffffff) text. Radius: `md` (0.375rem). No shadow; the authority comes from the color density.
*   **Secondary:** `surface-container-high` background with `on_primary_fixed_variant` text. This feels integrated into the page, not "pasted" on.
*   **Tertiary:** Transparent background, `primary` text. Use for low-priority "Go Back" or "Cancel" actions.

### Cards & Lists
*   **The Divider Ban:** Explicitly forbid 1px horizontal lines between list items. Instead, use `16px` of vertical white space or a very subtle background shift on hover (`surface_container_low`).
*   **Structure:** Cards should use `xl` (0.75rem) roundedness to feel modern and approachable.

### Input Fields
*   **Style:** Minimalist. No 4-sided boxes. Use a `surface_container_low` fill with a 2px bottom-stroke of `outline`. 
*   **Focus State:** The bottom stroke transforms into `secondary` (#006b5f) to provide a "calm" focus indicator.

### Status Badges
*   **Execution:** Avoid high-saturation "traffic light" colors. Use the `fixed_dim` variants (e.g., `primary_fixed_dim`) for the background and the `on_primary_fixed` for the text. This creates a "Tone-on-Tone" effect that looks premium and is easier on the eyes.

### Signature Component: The Stepper
*   **Design:** A vertical, asymmetrical stepper. Instead of dots, use `headline-sm` numbers. Completed steps should fade to `on_surface_variant` (40% opacity), while the active step is highlighted by a `secondary` vertical bar to the left.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical margins. For example, a wider left margin for a headline to create a "Pull-Quote" editorial feel.
*   **Do** prioritize "Breathing Room." If you think there is enough white space, add 8px more.
*   **Do** ensure all text on `primary` backgrounds meets a 4.5:1 contrast ratio (WCAG AA).

### Don't
*   **Don't** use pure black (#000000). Always use `on_surface` (#141b2b) for text to maintain a sophisticated ink-on-paper feel.
*   **Don't** use "Card-in-Card" layouts with borders. Use shifts in surface tones to show nesting.
*   **Don't** use default Inter tracking for headers. Always tighten them slightly to achieve an "Expensive" look.

---

**Director's Note:** Every pixel in this design system must serve a purpose. We are not just building forms; we are building the digital facade of a nation. Keep it clean, keep it quiet, and let the typography lead the way.