# @rivet-iu/cli

## 1.0.0-alpha.2

### Minor Changes

- [#898](https://github.com/indiana-university/rivet-source/pull/898) [`d8d6e54`](https://github.com/indiana-university/rivet-source/commit/d8d6e5479e828cb612c561e2f3d4231226880d1d) Thanks [@zttodd](https://github.com/zttodd)! - - Added `init` command, which creates a starter `rivet.yaml` config file.
  - Added `build` command, which builds Rivet's CSS, JavaScript, and assets from `rivet.yaml`, including only the stickers you list. Set the output directory with `outputDir` in the config or the `--output` option. Use `--config` to choose a different config file and `--verbose` for detailed build output.
  - The `build` command empties the output directory before each build, but only if the directory is new, empty, or contains `rivet.css` and `rivet.js` from a previous build. Otherwise it stops with an error, so your other files aren't deleted.

### Patch Changes

- [#923](https://github.com/indiana-university/rivet-source/pull/923) [`f8c354f`](https://github.com/indiana-university/rivet-source/commit/f8c354fb0e4a211fae51e692158165b10642d5e8) Thanks [@basham](https://github.com/basham)! - Updated dependencies.
  - Commander 15.1.0.

- Updated dependencies [[`f8c354f`](https://github.com/indiana-university/rivet-source/commit/f8c354fb0e4a211fae51e692158165b10642d5e8), [`56c1360`](https://github.com/indiana-university/rivet-source/commit/56c1360d80fd867eac2c91c1792886661bb46c8d), [`d8d6e54`](https://github.com/indiana-university/rivet-source/commit/d8d6e5479e828cb612c561e2f3d4231226880d1d), [`3cc87f7`](https://github.com/indiana-university/rivet-source/commit/3cc87f7fa47f16b65cf355f946041f9c402550bf), [`9122fd8`](https://github.com/indiana-university/rivet-source/commit/9122fd85559b2fc2a36826da47203eac5e5f5234), [`fe98464`](https://github.com/indiana-university/rivet-source/commit/fe98464c62c6c45e026f53f362a1b290a3bae432), [`a9e69d7`](https://github.com/indiana-university/rivet-source/commit/a9e69d7f8ac597d68336d5954c204607cd0e5713), [`8d28512`](https://github.com/indiana-university/rivet-source/commit/8d285126a65686bc0f2396d264e07234d82c11ac), [`d255437`](https://github.com/indiana-university/rivet-source/commit/d255437cc14e75809d4124c4058cb51cb1d59f58), [`5606c2a`](https://github.com/indiana-university/rivet-source/commit/5606c2a1f481bdb40fec03723d9fcccf6cccdaa6), [`c8a4f43`](https://github.com/indiana-university/rivet-source/commit/c8a4f438c054781175693c02525b1184f103f1eb), [`e72c4f9`](https://github.com/indiana-university/rivet-source/commit/e72c4f92a58d98e5d8ab1ebeb1d21f0f60db849c), [`7ec8847`](https://github.com/indiana-university/rivet-source/commit/7ec884715fbe15a5738649aefbc3520352e96a86), [`f378110`](https://github.com/indiana-university/rivet-source/commit/f378110dd16566dfa0eddb960aac21ee65b6eac5), [`e66d603`](https://github.com/indiana-university/rivet-source/commit/e66d603a44db17dae62ec46a4b2c2f2d4f127286)]:
  - @rivet-iu/core@3.0.0-alpha.13
  - @rivet-iu/tokens@1.0.0-alpha.3

## 1.0.0-alpha.1

### Minor Changes

- 3bf4ec3: [#892](https://github.com/indiana-university/rivet-source/pull/892) - Initial release
