# v3 alignment tasks

Tasks to align v3 components and utilities with [components.md](components/components.md) and [principles.md](../../../principles.md). Check off each task in the pull request that completes it. When a component or utility has its own `.md` file, move its remaining tasks into that file, under "Proposed tasks." Delete this file when every task is done.

Scope: components that define an `rvt-*` element in `.metadata.js` (breadcrumbs, button, eyebrow, icon, link, loader, pagination, series-nav, sr-only, table), plus the global attributes and utilities they rely on. v2 components are out of scope, including Cal (the example in the Parts section) and Sticker.

## Global attributes

- [ ] Rename `rvt-util` to `data-rvt-util` everywhere (`sr-only` is currently the only utility):
  - CSS: `[rvt-util~="sr-only"]` in `utilities/sr-only/sr-only.css`
  - Linter messages in `utilities/sr-only/sr-only.metadata.js` and `components/sr-only/sr-only.metadata.js`
  - 23 uses in `.astro` files, including table, footer, header, input-group, layouts, utilities, and `sandbox/src/layouts/SandboxLayout.astro`
  - Changeset `.changeset/gentle-tables-sit.md` (not released yet, so no deprecation is needed)
- [ ] Replace `<section rvt-table-responsive>` with `<section data-rvt-util="table-responsive">`. The spec allows only two global attributes. Update `table.css`, `table.metadata.js`, `table.test.js`, `table-responsive.astro`, and changeset `.changeset/spotty-moons-repeat.md` (not released yet).
- [ ] Add linting for `data-rvt-part`. Declare it as a global attribute with an `allowed()` check, like the current `rvt-table-responsive` check in `table.metadata.js`. The check finds the nearest `rvt-*` ancestor and flags:
  - `data-rvt-part` used outside an `rvt-*` element
  - a part name the ancestor component does not list in its metadata
- [ ] Decide where each component lists its part names in `.metadata.js` (for example, a `parts` export), so the linter rule can read them.

## Utilities

- [ ] Migrate the v2 utility classes to `data-rvt-util` values: border, color, display, flex, gap, shadow, spacing, stack, typography, visibility, width, and z-index (for example, `rvt-flex` and `rvt-p-all-xs`). Decide on the value names, add deprecation entries for the old classes, and add a `.md` file for each utility, like `utilities/sr-only/sr-only.md`.
- [ ] In `utilities/sr-only/sr-only.css`, replace the deprecated `clip: rect(0 0 0 0)` with `clip-path: inset(50%)`.

## Standards checks

From the "Standards over shortcuts" principle.

- [ ] Add W3C validation of the sandbox examples to CI. HTML-validate does not check for unknown attributes, which is why `rvt-util` went unnoticed. Options:
  - Run the W3C validator locally using the `vnu-jar` npm package (needs Java in CI).
  - Write a custom HTML-validate rule that flags attributes on native elements that are not defined by the HTML standard, `aria-*`, or `data-*`.
- [ ] Add the standard `text-size-adjust: 100%` to `base/reset.css`. It currently sets only `-webkit-text-size-adjust: 100%`. Keep the prefixed line as a fallback for Safari.

## All components

- [ ] Decide how default sizes work. The spec says `medium` is the default, but:
  - `<rvt-button>` and `<rvt-link type="action">` default to 40px, between `medium` (32px) and `x-large` (48px), so the default is effectively `large`. There is no `[size="large"]` rule.
  - `<rvt-loader>` defaults to 16px, the same as `xxs`.
  - Then either update the spec to say the default depends on the component, or change the CSS so no `size` attribute means `medium`.
- [ ] Add a `.md` file to each component folder. Only `sr-only` has one so far; use it as a model. Cover what it is, when to use it, when not to use it, and why it works the way it does.
- [ ] Remove `rvt-*` classes from v3 sandbox examples. The spec treats any `rvt-*` class as a v2 leftover:
  - `components/button/button-stretch.astro`: `rvt-button-group`
  - `components/icon/icon.astro`: `rvt-list-plain`, `rvt-items-center`, `rvt-flex`, `rvt-gap-xs`
  - `components/loader/loader-centered.astro`: `rvt-flex`, `rvt-justify-center`, `rvt-p-tb-xxl`, `rvt-border-all`, `rvt-border-radius`
  - `components/table/table.astro`: `rvt-stack`

## Button

- [ ] Rename `size="extra-large"` to `x-large` in the metadata, CSS, tests, and examples.
- [ ] Change `[trait="stretch"]` to `[trait~="stretch"]` in `button.css` so it still matches when more than one trait is set.
- [ ] Use `trait="icon-only"` for icon-only buttons. `button.css` detects them with `:has(> rvt-icon):has(> rvt-sr-only)`, which also matches a button with visible text, an icon, and hidden text. Add `icon-only` to the trait enum, add the button to the `iconOnly` export with `content: "button"` (and one for `a`), select `[trait~="icon-only"]` in the CSS, and keep `.rvt-button--icon-only` for v2. See [`icon-only`](components/components.md#icon-only).

## Eyebrow

- [ ] Replace `type="normal|strong"` with `tone="normal|strong"` in the metadata, CSS, tests, and examples.
- [ ] Replace `size="normal"` with a CSS keyword (likely `medium`), or remove it so leaving `size` off gives the default. Keep `size="fluid"` as a component-specific value for now.

## Icon

- [ ] Check `name` values against the icon set. A misspelled name currently renders nothing and passes the linter. The valid names are the keys in `@rivet-iu/tokens/tokens/icon.json`.

## Loader

- [ ] Rename sizes to the CSS `font-size` keywords: `xxs` → `xx-small`, `xs` → `x-small`, `sm` → `small`, `md` → `medium`, `lg` → `large`, `xl` → `x-large`, `xxl` → `xx-large`. Update the `sizes` export, the CSS attribute selectors, tests, and examples. Keep the v2 `.rvt-loader--*` class selectors as they are.
- [ ] Decide with the accessibility team how the loader should behave with `prefers-reduced-motion: reduce`. The loader is the [exception](components/components.md#animation) to the no-animation rule, but its 0.8s infinite spin in `loader.css` does not change when people ask for less motion. Options to discuss:
  - Slow the spin.
  - Replace the spin with an animation that does not move, such as a pulse in opacity.
  - Replace the spin with a static indicator, such as loading text.
  - Keep the spin, because it is the only active feedback.

## Series nav

- [ ] Identify each link's title with a part instead of a bare `<span>`. In `series-nav.css`, the `span` selectors (including the hover underline) match any `<span>` in the component, including one inside `<rvt-eyebrow>`.
  - Markup: `<span>Norval Ashton</span>` → `<span data-rvt-part="title">Norval Ashton</span>`
  - CSS: `span` → `[data-rvt-part="title"]`
  - Metadata: list the `title` part, and require at most one `[data-rvt-part="title"]` per link.
  - Update tests and `series-nav.astro`.
- [ ] Fix `permittedContent` in `series-nav.metadata.js`. It allows `rvt-eyebrow` and `span` as direct children of `<rvt-series-nav>`, but they belong inside the `<a>`. It should permit only `a`.

## sr-only

- [ ] In `utilities/sr-only/sr-only.astro`, replace `<span rvt-util="sr-only">` with `<rvt-sr-only>`. A `<span>` is neither interactive nor restricted to a specific parent, so it does not need the utility attribute.
- [ ] The `.rvt-sr-only` deprecation in `utilities/sr-only/sr-only.metadata.js` only suggests the utility attribute. The spec says to use `<rvt-sr-only>` unless the element must receive focus. Update the replacement message to cover both `<rvt-sr-only>` and `data-rvt-util="sr-only"`.

## Switch

Switch is still a v2 component. Handle this task when it is migrated to v3.

- [ ] Consider removing the `transition: left 0.2s ease` on the toggle's `::before` and `::after` in `switch.css`. The [Animation](components/components.md#animation) section says components do not animate, and the loader is the only exception.

## Open questions

- [ ] The W3C validator shows an info notice (not an error) for `name` on custom elements: "The 'name' attribute is never allowed on the 'rvt-icon' element." `type`, `size`, `icon`, `src`, and other names do not trigger it. Decide whether to keep `name` as the shared attribute or switch to `icon`, which passes cleanly.
