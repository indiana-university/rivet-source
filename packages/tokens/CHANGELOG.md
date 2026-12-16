# @rivet-iu/tokens

## 1.0.0-alpha.3

### Minor Changes

- [#898](https://github.com/indiana-university/rivet-source/pull/898) [`d8d6e54`](https://github.com/indiana-university/rivet-source/commit/d8d6e5479e828cb612c561e2f3d4231226880d1d) Thanks [@zttodd](https://github.com/zttodd)!
  - Added a build function the CLI uses to build only the selected stickers. Style Dictionary, Sharp, SVGO, and png-to-ico are now regular dependencies instead of dev dependencies.
  - Reduced sticker file size by optimizing sticker path data.

- [#922](https://github.com/indiana-university/rivet-source/pull/922) [`e66d603`](https://github.com/indiana-university/rivet-source/commit/e66d603a44db17dae62ec46a4b2c2f2d4f127286) Thanks [@basham](https://github.com/basham)!
  - Added `brand.ultra-dark` (`[#420505](https://github.com/indiana-university/rivet-source/issues/420505)`).
  - Changed `base.extra-light` to `#F7F7F8` and `brand.light` to `#EDDDC4`.

### Patch Changes

- [#923](https://github.com/indiana-university/rivet-source/pull/923) [`f8c354f`](https://github.com/indiana-university/rivet-source/commit/f8c354fb0e4a211fae51e692158165b10642d5e8) Thanks [@basham](https://github.com/basham)! - Updated dependencies.
  - Style Dictionary 5.8.0 and Sharp 0.35.6.

## 1.0.0-alpha.2

### Minor Changes

- [#903](https://github.com/indiana-university/rivet-source/pull/903) [`7bbb39a`](https://github.com/indiana-university/rivet-source/commit/7bbb39aff843ea573589e6ed9c61a87b8e58c9e6) Thanks [@gfitzwat](https://github.com/gfitzwat)! - Generate favicons from tokens (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`).

- [#895](https://github.com/indiana-university/rivet-source/pull/895) [`516ee7b`](https://github.com/indiana-university/rivet-source/commit/516ee7b39264f16dec21ad693ce1c90acdeab8e9) Thanks [@basham](https://github.com/basham)! - Add brand-ultra-light color token and background-light color theme. Use this new color in alert, accordion, pagination, series nav, and table components.

## 1.0.0-alpha.1

### Minor Changes

- 08cd982: [#889](https://github.com/indiana-university/rivet-source/pull/889) - Add prepare script.

### Patch Changes

- 08cd982: [#873](https://github.com/indiana-university/rivet-source/pull/873) - Add font files to dist output.
- 08cd982: [#890](https://github.com/indiana-university/rivet-source/pull/890) - Update serif and mono styles.
- 08cd982: [#862](https://github.com/indiana-university/rivet-source/pull/862) - Update brand-extra-light color.
