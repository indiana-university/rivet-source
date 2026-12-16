---
"@rivet-iu/core": minor
"@rivet-iu/tokens": minor
---

- Core: Renamed `<rvt-link size="extra-large">` to `size="x-large"`, to match the CSS `font-size` keywords.
- Core: `size`, `tone`, and `trait` on `<rvt-link>` now only apply to `type="action"`. The linter flags them on other types.
- Core: Removed support for `<rvt-icon>` inside `<rvt-link>`. The link sets its icon from the `href`, and the linter flags any `<rvt-icon>`. v2 `.rvt-button--cta` markup is unchanged.
- Core: Icon-only action links are now square at every size (48, 40, 32, and 24px).
- Core: `trait="stretch"` on `<rvt-link>` now works when combined with other traits.
- Core: Reduced the inline padding of action links and buttons.
- Core: Documented the link component, and documented in the component architecture that components do not animate, except the loader.
- Tokens: Added `brand.ultra-dark` (`#420505`).
- Tokens: Changed `base.extra-light` to `#F7F7F8` and `brand.light` to `#EDDDC4`.
