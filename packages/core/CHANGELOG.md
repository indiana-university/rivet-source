# @rivet-iu/core

## 3.0.0-alpha.13

### Minor Changes

- [#918](https://github.com/indiana-university/rivet-source/pull/918) [`56c1360`](https://github.com/indiana-university/rivet-source/commit/56c1360d80fd867eac2c91c1792886661bb46c8d) Thanks [@gfitzwat](https://github.com/gfitzwat)! - Deprecated `.rvt-badge` classes in favor of `<rvt-badge>` with `intent` and `tone` attributes.

- [#898](https://github.com/indiana-university/rivet-source/pull/898) [`d8d6e54`](https://github.com/indiana-university/rivet-source/commit/d8d6e5479e828cb612c561e2f3d4231226880d1d) Thanks [@zttodd](https://github.com/zttodd)! - - CLI: Added `init` command, which creates a starter `rivet.yaml` config file.
  - Added a build function the CLI uses to build Rivet inside your project. Vite, Sass, and the Vite plugins are now regular dependencies instead of dev dependencies.

- [#908](https://github.com/indiana-university/rivet-source/pull/908) [`3cc87f7`](https://github.com/indiana-university/rivet-source/commit/3cc87f7fa47f16b65cf355f946041f9c402550bf) Thanks [@basham](https://github.com/basham)! - Updated eyebrow style to use new `<rvt-eyebrow>` component.

- [#910](https://github.com/indiana-university/rivet-source/pull/910) [`9122fd8`](https://github.com/indiana-university/rivet-source/commit/9122fd85559b2fc2a36826da47203eac5e5f5234) Thanks [@basham](https://github.com/basham)! - Added `<rvt-sr-only>` component and `rvt-util="sr-only"` utility.

- [#912](https://github.com/indiana-university/rivet-source/pull/912) [`a9e69d7`](https://github.com/indiana-university/rivet-source/commit/a9e69d7f8ac597d68336d5954c204607cd0e5713) Thanks [@basham](https://github.com/basham)! - Deprecated `.rvt-pagination` in favor of `<rvt-pagination>`.

- [#919](https://github.com/indiana-university/rivet-source/pull/919) [`8d28512`](https://github.com/indiana-university/rivet-source/commit/8d285126a65686bc0f2396d264e07234d82c11ac) Thanks [@basham](https://github.com/basham)! - Replaced button `width` attribute with `trait` attribute.

- [#914](https://github.com/indiana-university/rivet-source/pull/914) [`d255437`](https://github.com/indiana-university/rivet-source/commit/d255437cc14e75809d4124c4058cb51cb1d59f58) Thanks [@gfitzwat](https://github.com/gfitzwat)! - Deprecated `.rvt-loader` in favor of `<rvt-loader>`, with size modifiers replaced by a `size` attribute. Also deprecated `.rvt-loader--reverse`, since color themes now adapt the loader to its context, and `.rvt-button--loading`, whose styles were dropped in Rivet 3; use `aria-busy` and `disabled` on the button instead.

- [#913](https://github.com/indiana-university/rivet-source/pull/913) [`5606c2a`](https://github.com/indiana-university/rivet-source/commit/5606c2a1f481bdb40fec03723d9fcccf6cccdaa6) Thanks [@basham](https://github.com/basham)! - Deprecated `.rvt-seriesnav` in favor of `<rvt-series-nav>`.

- [#911](https://github.com/indiana-university/rivet-source/pull/911) [`c8a4f43`](https://github.com/indiana-university/rivet-source/commit/c8a4f438c054781175693c02525b1184f103f1eb) Thanks [@basham](https://github.com/basham)! - Deprecated `.rvt-breadcrumbs` in favor of `<rvt-breadcrumbs>`.

- [#920](https://github.com/indiana-university/rivet-source/pull/920) [`e72c4f9`](https://github.com/indiana-university/rivet-source/commit/e72c4f92a58d98e5d8ab1ebeb1d21f0f60db849c) Thanks [@basham](https://github.com/basham)! - Update skip and social links to use `<rvt-link>`

- [#916](https://github.com/indiana-university/rivet-source/pull/916) [`7ec8847`](https://github.com/indiana-university/rivet-source/commit/7ec884715fbe15a5738649aefbc3520352e96a86) Thanks [@gfitzwat](https://github.com/gfitzwat)! - Deprecated `.rvt-table` classes in favor of `<rvt-table>` and `<section rvt-table-responsive>`.

- [#915](https://github.com/indiana-university/rivet-source/pull/915) [`f378110`](https://github.com/indiana-university/rivet-source/commit/f378110dd16566dfa0eddb960aac21ee65b6eac5) Thanks [@basham](https://github.com/basham)! - - Deprecated `.rvt-button` in favor of `<rvt-button>`.
  - Deprecated `.rvt-button--cta` and `.rvt-cta` in favor of `<rvt-link type="action">`.

- [#922](https://github.com/indiana-university/rivet-source/pull/922) [`e66d603`](https://github.com/indiana-university/rivet-source/commit/e66d603a44db17dae62ec46a4b2c2f2d4f127286) Thanks [@basham](https://github.com/basham)! - - Core: Renamed `<rvt-link size="extra-large">` to `size="x-large"`, to match the CSS `font-size` keywords.
  - `size`, `tone`, and `trait` on `<rvt-link>` now only apply to `type="action"`. The linter flags them on other types.
  - Removed support for `<rvt-icon>` inside `<rvt-link>`. The link sets its icon from the `href`, and the linter flags any `<rvt-icon>`. v2 `.rvt-button--cta` markup is unchanged.
  - Icon-only action links are now square at every size (48, 40, 32, and 24px).
  - `trait="stretch"` on `<rvt-link>` now works when combined with other traits.
  - Reduced the inline padding of action links and buttons.
  - Documented the link component, and documented in the component architecture that components do not animate, except the loader.

### Patch Changes

- [#923](https://github.com/indiana-university/rivet-source/pull/923) [`f8c354f`](https://github.com/indiana-university/rivet-source/commit/f8c354fb0e4a211fae51e692158165b10642d5e8) Thanks [@basham](https://github.com/basham)! - Updated dependencies.
  - Vite 8.4.4, Sass 1.109.0, and the Crimson Pro, Roboto Flex, and Roboto Mono fonts. The fonts cover a few more characters.

- [#921](https://github.com/indiana-university/rivet-source/pull/921) [`fe98464`](https://github.com/indiana-university/rivet-source/commit/fe98464c62c6c45e026f53f362a1b290a3bae432) Thanks [@basham](https://github.com/basham)! - - Documented component architecture.
  - Documented principles.
  - Documented sr-only component and utility.
  - Added task list needed to align codebase to new architecture.
- Updated dependencies [[`f8c354f`](https://github.com/indiana-university/rivet-source/commit/f8c354fb0e4a211fae51e692158165b10642d5e8), [`d8d6e54`](https://github.com/indiana-university/rivet-source/commit/d8d6e5479e828cb612c561e2f3d4231226880d1d), [`e66d603`](https://github.com/indiana-university/rivet-source/commit/e66d603a44db17dae62ec46a4b2c2f2d4f127286)]:
  - @rivet-iu/tokens@1.0.0-alpha.3

## 3.0.0-alpha.12

### Minor Changes

- [#903](https://github.com/indiana-university/rivet-source/pull/903) [`7bbb39a`](https://github.com/indiana-university/rivet-source/commit/7bbb39aff843ea573589e6ed9c61a87b8e58c9e6) Thanks [@gfitzwat](https://github.com/gfitzwat)! - Generate favicons from tokens (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`).

- [#900](https://github.com/indiana-university/rivet-source/pull/900) [`302ae49`](https://github.com/indiana-university/rivet-source/commit/302ae49490295f33edf54b31e3ce09a7ef5cd126) Thanks [@basham](https://github.com/basham)! - Lint packages with HTML-validate.

- [#897](https://github.com/indiana-university/rivet-source/pull/897) [`691af88`](https://github.com/indiana-university/rivet-source/commit/691af88869bb4cdf24089aeb036c1e706753284b) Thanks [@basham](https://github.com/basham)! - Header dropdown menu:

  - Do not move focus to the first item if it opened due to a mouse event.
  - Left align item labels to align with the menu label.
  - Use anchor positioning API to keep the menu contained to the viewport boundaries.
  - Improve contrast in all color themes.
  - Items labels no longer span multiple lines.
  - Set menu width based on the item label width.
  - Align the `aria-current` style with other v3 work.

  Priority nav:

  - Use `<rvt-icon>` for the "More" chevron rather than using an inline SVG.

- [#895](https://github.com/indiana-university/rivet-source/pull/895) [`516ee7b`](https://github.com/indiana-university/rivet-source/commit/516ee7b39264f16dec21ad693ce1c90acdeab8e9) Thanks [@basham](https://github.com/basham)! - Add brand-ultra-light color token and background-light color theme. Use this new color in alert, accordion, pagination, series nav, and table components.

### Patch Changes

- [#899](https://github.com/indiana-university/rivet-source/pull/899) [`3cb178d`](https://github.com/indiana-university/rivet-source/commit/3cb178d55370d0fbfcf13e2a598d9f0be099626c) Thanks [@basham](https://github.com/basham)! - Breadcrumbs: Adjusted current page style to make it look less like a link.

- [#894](https://github.com/indiana-university/rivet-source/pull/894) [`370f725`](https://github.com/indiana-university/rivet-source/commit/370f725f951f444ccf9c2bd6bb151e3531158301) Thanks [@basham](https://github.com/basham)! - Updated dependencies.
- Updated dependencies [[`7bbb39a`](https://github.com/indiana-university/rivet-source/commit/7bbb39aff843ea573589e6ed9c61a87b8e58c9e6), [`516ee7b`](https://github.com/indiana-university/rivet-source/commit/516ee7b39264f16dec21ad693ce1c90acdeab8e9)]:
  - @rivet-iu/tokens@1.0.0-alpha.2

## 3.0.0-alpha.11

### Minor Changes

- 08cd982: [#872](https://github.com/indiana-university/rivet-source/pull/872) - Add border variable.
- 08cd982: [#868](https://github.com/indiana-university/rivet-source/pull/868) - Create Drilldown component.
- 08cd982: [#873](https://github.com/indiana-university/rivet-source/pull/873) - Add font files to dist output.
- 08cd982: [#889](https://github.com/indiana-university/rivet-source/pull/889) - Add prepare script.

### Patch Changes

- 08cd982: [#859](https://github.com/indiana-university/rivet-source/pull/859) - Fix padding in billboard reverse variant.
- 08cd982: [#891](https://github.com/indiana-university/rivet-source/pull/891) - Fix Safari bug: Oblique style in Hero component does not work.
- 08cd982: [#875](https://github.com/indiana-university/rivet-source/pull/875) - Reduce margin on section intro teaser.
- 08cd982: [#863](https://github.com/indiana-university/rivet-source/pull/863) - Feature Card: Only show arrow if there is a link in the title.
- 08cd982: [#878](https://github.com/indiana-university/rivet-source/pull/878) - Dropdown: Increase contrast within crimson theme.
- 08cd982: [#870](https://github.com/indiana-university/rivet-source/pull/870) - Keep focus outline on top without applying relative position.
- 08cd982: [#874](https://github.com/indiana-university/rivet-source/pull/874) - Remove font stretch in rich text headings.
- 08cd982: [#860](https://github.com/indiana-university/rivet-source/pull/860) - Fix square border radius on stickers.
- 08cd982: [#867](https://github.com/indiana-university/rivet-source/pull/867) - Remove max-width on quote.
- 08cd982: [#864](https://github.com/indiana-university/rivet-source/pull/864) - Upgrade dependencies and format code.
- 08cd982: [#861](https://github.com/indiana-university/rivet-source/pull/861) - Add inline code styles.
- 08cd982: [#865](https://github.com/indiana-university/rivet-source/pull/865) - Fix feature card arrow hover color.
- 08cd982: [#890](https://github.com/indiana-university/rivet-source/pull/890) - Update serif and mono styles.
- 08cd982: [#866](https://github.com/indiana-university/rivet-source/pull/866) - Refine stat group component.
- Updated dependencies [08cd982]
  - @rivet-iu/tokens@1.0.0-alpha.1
