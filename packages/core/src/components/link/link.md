# Link

The `<rvt-link>` element styles the `<a>` inside it. It takes people somewhere: another page, another spot on this page, or another site.

```html
<rvt-link type="action" tone="strong">
	<a href="/apply">Apply now</a>
</rvt-link>
```

`<rvt-link>` has three types:

| `type`   | What it is                                                    |
| -------- | ------------------------------------------------------------- |
| `action` | Looks like a button and ends in an arrow, such as "Apply now" |
| `social` | A small outlined square with a social media logo              |
| `skip`   | Hidden until it receives focus, then jumps to other content   |

Without a `type`, `<rvt-link>` adds no styles.

## When to use it

- When the click goes somewhere, such as the application page.
- To make a key next step stand out more than a plain text link would, such as "Request info" on a landing page or next steps at the end of a section.
- For links to IU's official social media accounts, usually in a footer or contact card (`type="social"`).

## When not to use it

- When the click does something on the current page, such as saving or filtering. Use a button instead.
- For more than one `tone="strong"` link in a section.
- With "Learn more" or "Click here" as the label. Name the destination instead.

## Link or button?

Ask what happens when someone clicks it. If the person goes somewhere, use a link. If something happens on the current page, use a [button](../button/button.md).

| On click                                                   | Example                               | Use    |
| ---------------------------------------------------------- | ------------------------------------- | ------ |
| Opens another page on the site                             | "Apply now"                           | Link   |
| Jumps to a spot on the same page                           | "See deadlines"                       | Link   |
| Opens another website                                      | "Visit the Bursar"                    | Link   |
| Does something here: submits, saves, filters, opens a menu | "Submit application", "Apply filters" | Button |

Action links end in an arrow and are crimson on light pages. Buttons are black and never have an arrow.

## Action links

### Arrow

The arrow tells people generally where they will go. The component picks it from the `href`, so you never choose or paste an icon:

| `href`               | Destination               | Arrow            |
| -------------------- | ------------------------- | ---------------- |
| Starts with `#`      | A section on this page    | `arrow-down`     |
| Starts with `http`   | A different website       | `arrow-up-right` |
| Anything else        | Another page on this site | `arrow-right`    |
| No `href` (disabled) | Nowhere                   | `arrow-right`    |

```html
<rvt-link type="action">
	<a href="/events">View all events</a>
</rvt-link>
<rvt-link type="action">
	<a href="#faqs">Jump to FAQs</a>
</rvt-link>
<rvt-link type="action">
	<a href="https://www.eventbrite.com/e/123">Register on Eventbrite</a>
</rvt-link>
```

### Tone

| `tone`             | Use it for                                                                   |
| ------------------ | ---------------------------------------------------------------------------- |
| `strong`           | The most important destination in a section. Use one per section.            |
| `normal` (default) | Secondary destinations, such as "View all programs" next to "Apply now".     |
| `subtle`           | Low-priority destinations, such as "Back to all news" at the end of a story. |

### Size

`large` is the default. Go bigger or smaller only to match how roomy the layout is.

| `size`            | Use it for                            | Example                                     |
| ----------------- | ------------------------------------- | ------------------------------------------- |
| `x-large`         | Roomy marketing pages and heroes      | "Apply now" in a hero                       |
| `large` (default) | Main page content, cards and sidebars | "Schedule an appointment" on a contact card |
| `medium`          | Compact areas, such as search results | "View program" on each result               |
| `small`           | Tables and dense layouts              | "Details" in a table row                    |

On marketing pages where `x-large` is the norm, still use `large` inside cards, sidebars, and text blocks.

Links keep the same height on desktop and mobile.

### Icon only

An action link with only hidden text displays as a square with just the arrow. Use it only in tight spots where the words nearby already make the destination clear, such as the end of a table row. Only arrows are allowed.

```html
<rvt-link type="action" size="small">
	<a href="/programs/biology">
		<rvt-sr-only>Biology program details</rvt-sr-only>
	</a>
</rvt-link>
```

### Stretch

Use `trait="stretch"` to make the link fill the width of its container.

```html
<rvt-link type="action" trait="stretch">
	<a href="/apply">Apply now</a>
</rvt-link>
```

`size`, `tone`, and `trait` only apply to `type="action"`.

### Groups

In groups of action links, place strong action links before normal action links.

## Social links

A social link is a small outlined square with a platform logo. The component picks the logo from the `href`:

| Platform  | `href` starts with                                     |
| --------- | ------------------------------------------------------ |
| Email     | `mailto:`                                              |
| Bluesky   | `https://bsky.app`                                     |
| Facebook  | `https://www.facebook.com`, `https://fb.me`            |
| Instagram | `https://www.instagram.com`, `https://instagr.am`      |
| LinkedIn  | `https://www.linkedin.com`, `https://lnkd.in`          |
| X         | `https://x.com`, `https://twitter.com`, `https://t.co` |
| YouTube   | `https://www.youtube.com`, `https://youtu.be`          |
| Other     | Anything else shows a generic link icon                |

Social links have no visible text, so give each one a label with `<rvt-sr-only>`:

```html
<rvt-link type="social">
	<a href="https://www.instagram.com/iubloomington">
		<rvt-sr-only>IU Bloomington on Instagram</rvt-sr-only>
	</a>
</rvt-link>
```

Use social links only for IU's official accounts.

## Skip links

A skip link lets keyboard users jump past content. It is hidden until it receives focus. It is commonly used in the header to skip past the global navigation, directly to the main content.

```html
<rvt-link type="skip">
	<a href="#main-content">Skip to main content</a>
</rvt-link>
```

## Writing tips

- **Label:** Name the destination, such as "All Events" or "Dashboard."
- **Length:** Use one to four words.
- **Be specific:** "Download the guide" is clear. "Click here" and "Learn more" are not.
- **External destinations:** Say where the link goes, such as "Register on Eventbrite."

## Accessibility

- Use a real `<a>` with an `href`, never a `<button>`. `<rvt-link>` permits only one `<a>`, and the linter flags any other child.
- Give icon-only and social links a hidden label with `<rvt-sr-only>`, such as "IU on Instagram." Do not use `aria-label`.
- If a link opens a new tab, say so to screen readers, such as `<rvt-sr-only>(opens in a new tab)</rvt-sr-only>`.
- Each label should make sense on its own, without "Click here" or "Learn more."
- Action links and buttons look different by more than color: action links have the arrow.

## Why it is the way it is

In Rivet v2, these were separate classes: `rvt-cta`, `rvt-skip-link`, and `rvt-social-link`, with a modifier class for each social platform. v3 combines them into one component family with the `type` attribute, because they are all links that take people somewhere.

v3 relies on the `href` to choose the arrow and the social logo. Because the destination is already in the markup, the icon always matches it, and you do not paste inline SVGs or pick a platform modifier.

The linter flags these v2 classes and suggests the v3 replacement. See `deprecatedClasses` in `link.metadata.js`.

## Design reference

This file is based on the [Rivet 3 Guide](https://manselldesign.github.io/rivet-component-guide/#link). The guide also has the full spec for heights, padding, colors, and focus styles.

## Tasks

- [ ] The guide says links have no icon option, but `link.css` hides the arrow when the link contains an `<rvt-icon>` and styles the icon. Decide whether to remove that support and have the linter flag `<rvt-icon>` inside `<rvt-link>`.
  - We will add social icons as needed.
  - Do not allow `<rvt-icon>` in social links.
  - Do not allow `<rvt-icon>` in skip links.
  - Do not allow `<rvt-icon>` in action links.
- [ ] The guide uses a 12px arrow for `medium` and `small` action links, and for `small` icon-only links. `link.css` always draws a 16px arrow, and only scales an `<rvt-icon>` for `small`.
  - The arrow is for `small` only.
  - Add 12 pixel size arrows.
- [ ] Icon-only action links are smaller than the guide's squares, which match the height of links with words. The sandbox renders 40 × 40 (`x-large`), 32 × 32 (`large`), 28 × 28 (`medium`), and 20 × 20 (`small`), instead of 48, 40, 32, and 24. `<rvt-sr-only>` takes no space, so the link loses its line of text, but the block padding is still calculated as if the text were there. Consider setting the width and height to `--_size-height` for icon-only links.
  - Accurate catch.
- [ ] The inline padding only matches the guide at `large`. Measured from the outside edge (1px border plus padding), the guide's 16, 16, 12, and 8px render as 20, 16, 14, and 10px. `link.css` calculates the inline padding as the block padding plus 8px, so it grows with the height. Set it per size instead.
  - Medium: 12px
  - Evaluate again once using 12px icon.
- [ ] The guide calls for a 150ms fade on hover and focus changes, which is turned off for `prefers-reduced-motion: reduce`. `link.css` has no transitions.
  - We don't use animations in this component.
- [ ] In the dark and crimson themes, the hover color renders as `#efdfc8`. The guide's `brand-light` token is `#edddc4`. This is likely a difference in token values, not in the link styles.
  - Confirmed that this token did change.
  - `brand-light`: `#edddc4`
  - `brand-ultra-dark`: `#420505`
  - `base-extra-light`: `#F7F7F8`
