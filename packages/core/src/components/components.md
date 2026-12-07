# Components

## Source code

### Folder structure

Component folder names should match the HTML node name without the `rvt-` prefix. Component files should be prefixed with this same folder name. For example, for `<rvt-accordion>`:

```
components/
	accordion/
		accordion.astro
		accordion.css
		accordion.js
		accordion.md
		accordion.metadata.js
		accordion.test.js
```

### Astro files

`.astro` files are used as inputs into the `@rivet-iu/sandbox` package, to run the sandbox development environment. Consider these as useful examples of how to declare and compose components.

### Markdown files

`.md` files are human- and agent-friendly files that should include details about the component, such as:

- what it is
- when to use it
- when not to use it
- why it is the way it is
- tips and best practices
- research findings
- proposed tasks
- general notes

### Metadata files

`.metadata.js` files define the HTML API. It is used for:

- linting with the `@rivet-iu/cli` package
- unit tests with `.test.js` files

### Test files

`.test.js` files test HTML samples against the metadata to make sure it works as expected.

## HTML attributes

Components should generally adhere to the following attribute framework.

### `size`

### `spacing`

### State

### `tone`

Voice and tone are two distinct parts of content design.

- Voice declares _what_ is said.
- Tone declares _how_ it is said.

Similarly, the HTML content itself is the "voice" and the use of color conveys the visual tone.

Typically, there are three values for `tone`:

1. `normal` (default): Keep the content natural and neutral.
2. `strong`: Emphasize this content.
3. `subtle`: Deemphasize this content.

### `trait`

List boolean values in a single `trait` attribute rather than spreading them across multiple attributes. This keeps the API surface tidy.

For example, prefer this:

```html
<rvt-button trait="stretch"></rvt-button>
```

Rather than this:

```html
<rvt-button stretch></rvt-button>
```

### `type`

Declare major distinct look or behavior changes with the `type` attribute. This helps to consolidate components as a single family instead of spreading them across multiple components.

For example, prefer this:

```html
<rvt-link type="action">
	<rvt-link type="skip"> <rvt-link type="social"></rvt-link></rvt-link
></rvt-link>
```

Rather than this:

```html
<rvt-action-link>
	<rvt-skip-link> <rvt-social-link></rvt-social-link></rvt-skip-link
></rvt-action-link>
```
