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

## Attributes

Components should generally adhere to the following attribute framework.

### `size`

Set the `size` of a component to change its scale. It generally follows t-shirt sizing, which corresponds to a particular height in a `4px` grid:

| Value | Height |
| ----- | -----: |
| `xxs` |  `4px` |
| `xs`  |  `8px` |
| `sm`  | `16px` |
| `md`  | `24px` |
| `lg`  | `32px` |
| `xl`  | `40px` |

### `spacing`

Use the `spacing` attribute to adjust whitespace. For example, you can make it more compact to increase the information density for daily-used administration apps. Values typically are:

- `normal` (default)
- `compact`
- `loose`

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
<rvt-link type="action"></rvt-link>

<rvt-link type="skip"></rvt-link>

<rvt-link type="social"></rvt-link>
```

Rather than this:

```html
<rvt-action-link></rvt-action-link>

<rvt-skip-link></rvt-skip-link>

<rvt-social-link></rvt-social-link>
```

## Semantics

Wherever possible, use [HTML elements that have implicit ARIA roles](https://www.w3.org/TR/html-aria/#docconformance) ("semantic HTML") rather than pairing generic elements with the `role` attribute. For example, do this:

```html
<nav></nav>
```

Rather than this:

```html
<div role="navigation"></div>
```

## Composition

A component's HTML and CSS should be tightly coupled. This approach limits customization, but it provides more useful guardrails and streamlines the implementation.

The [BEM-style classes](https://www.getbem.com/) of Rivet 2 could be added to any element, which could result in an implementation that looks right but be less usable for certain users. The following is the documented way to implement pagination:

```html
<ul class="rvt-pagination">
	<li class="rvt-pagination__item">
		<a href="?page=1">
			<span class="rvt-sr-only">Page</span>
			1
	</li>
</ul>
```

This markup could be used but is less usable:

```html
<div class="rvt-pagination">
	<div class="rvt-pagination__item">
		<a href="?page=1">
			<span class="rvt-sr-only">Page</span>
			1
	</div>
</div>
```

Instead, the pagination component should be a list of links inside the `<rvt-pagination>` element. Additionally, the common pattern of `<span class="rvt-sr-only">` could be replaced with a more simple custom element.

```html
<rvt-pagination>
	<ul>
		<li>
			<a href="?page=1">
				<rvt-sr-only>Page</rvt-sr-only>
				1
		</li>
	</ul>
</rvt-pagination>
```

The outcome results in nesting of more HTML elements, but the markup is cleaner, making it easier to read and understand.
