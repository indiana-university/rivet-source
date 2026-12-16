# Components

A Rivet component is a custom element (`<rvt-*>`) that styles the native, semantic HTML placed inside it. The component does not replace native elements; it constrains them. The structure each component expects is defined in its `.metadata.js` file and enforced by the `@rivet-iu/cli` linter.

## Migration status

Rivet is migrating from v2 to v3. Only some components follow the architecture described in this document.

A component has been migrated to v3 when it has:

- a `<rvt-*>` custom element that wraps native HTML (for example, `<rvt-button><button>…</button></rvt-button>` instead of `<button class="rvt-button">`)
- a `.metadata.js` file that defines its elements and attributes

The `.metadata.js` file is the source of truth for a component's API. If this document and a metadata file disagree, follow the metadata file.

### Deprecated v2 classes

Each `.metadata.js` file can list `deprecatedClasses`. Each entry names a v2 class and, when one exists, its v3 `replacement`. The linter uses this list to flag v2 markup and suggest the v3 equivalent.

```js
export const deprecatedClasses = [
	{
		class: "rvt-button--full-width",
		replacement: `<rvt-button trait="stretch">`,
	},
];
```

Do not mix v2 classes and v3 elements for the same component.

## Source code

### Folder structure

Each component folder is named after its HTML element, without the `rvt-` prefix. The files in the folder are named after the folder. For example, for `<rvt-accordion>`:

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

Not every component needs every file. For example, a component without behavior has no `.js` file. Some components still use `.scss` instead of `.css`.

### Astro files

`.astro` files are inputs to the `@rivet-iu/sandbox` package, which runs the sandbox development environment. Treat them as working examples of how to declare and compose components.

A component can have more than one `.astro` file to show variations. Name these `<component>-<variation>.astro` (for example, `table-striped.astro`).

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

`.metadata.js` files define the HTML API. They are used for:

- linting with the `@rivet-iu/cli` package
- unit tests with `.test.js` files

Metadata can describe:

| Property              | Purpose                                              | Example                                                        |
| --------------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| `attributes`          | Allowed attributes and their values                  | `tone: { enum: ["normal", "strong", "subtle"] }`               |
| `permittedContent`    | Which children are allowed                           | `<rvt-pagination>` permits one `<ul>`                          |
| `requiredAncestors`   | Elements the component must be inside                | `<rvt-breadcrumbs>` must be inside `nav[aria-label]`           |
| `requiredDescendants` | Rules about descendants                              | `<rvt-pagination>` allows at most one `a[aria-current="page"]` |
| `allowed()`           | Custom rules, such as invalid attribute combinations | `<rvt-table>` disallows `trait="striped"` with `tone="subtle"` |
| `iconOnly`            | Which components support `trait="icon-only"`         | `<rvt-link type="action">` checks the text of its `<a>`        |

Rivet enforces this API with [HTML-validate](https://html-validate.org).

### Test files

`.test.js` files test HTML samples against the metadata to make sure it works as expected.

## Attributes

Use these shared attributes before adding new ones. The values listed are typical, not exhaustive. A component's `.metadata.js` file lists what it actually supports, which may be only some of these values or its own.

Omitting an attribute applies its default, and setting the default explicitly (for example, `tone="normal"`) is allowed. Values are lowercase and kebab-case.

### `intent`

Use `intent` to convey status or meaning, such as success or danger.

Typical values:

- `normal` (default)
- `info`
- `success`
- `warning`
- `danger`

### `name`

Use `name` to choose an item from a predefined set, such as an icon or sticker. The values are the keys of that set, so there are no typical values and no default.

```html
<rvt-icon name="chevron-left"></rvt-icon>
```

`name` identifies the item only. It does not give the element an accessible name. To label it for screen readers, use `<rvt-sr-only>`.

### `size`

Set `size` to change a component's scale. Values use the CSS [`font-size` keywords](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size#values) (`small`, not `sm`) so they are easy to read and familiar. Dimensions are multiples of `4px`.

Typical values:

- `xx-small`
- `x-small`
- `small`
- `medium`
- `large`
- `x-large`
- `xx-large`

### `spacing`

Use the `spacing` attribute to adjust whitespace. For example, use `compact` to increase the information density of administration apps people use every day.

Typical values:

- `normal` (default)
- `compact`
- `loose`

### `tone`

Use `tone` to set visual emphasis: _how_ something is said, not _what_ is said.

Typical values:

- `normal` (default)
- `strong`: the primary emphasis, such as the main action on a page (`<rvt-button tone="strong">`)
- `subtle`: reduced emphasis, such as a secondary or tertiary action

`tone` changes visual emphasis only. To convey meaning such as success or danger, use `intent`.

### `trait`

Combine on/off options in a single `trait` attribute rather than spreading them across multiple attributes. This keeps the API surface tidy.

Traits are independent modifiers that can be combined. Separate multiple traits with spaces, as with the `class` attribute.

For example, do this:

```html
<rvt-button trait="stretch"></rvt-button>

<rvt-table trait="cells striped"></rvt-table>
```

Rather than this:

```html
<rvt-button stretch></rvt-button>

<rvt-table cells striped></rvt-table>
```

#### `icon-only`

Use `trait="icon-only"` for a component that shows only an icon, such as an action link with just its arrow. Put the label in `<rvt-sr-only>`.

CSS cannot tell whether an element has visible text, so the trait tells the component which layout to use. The linter checks that the trait matches the content. It flags a component with no visible text and no trait, and a component with the trait and visible text. Text in `<rvt-sr-only>`, in the `sr-only` utility, or in an element with `hidden` does not count as visible.

To support it, list the component in the `iconOnly` export of its `.metadata.js` file. `element` matches the component, and `content` matches the descendant that holds its label:

```js
export const iconOnly = [
	{
		element: `rvt-link[type="action"]`,
		content: `a`,
	},
];
```

### `type`

Declare major, distinct changes in look or behavior with the `type` attribute. This keeps related variations in a single component family instead of spreading them across multiple components.

Types are mutually exclusive: a component has only one `type` at a time. If two options can be combined, use `trait` instead.

For example, do this:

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

### Global attributes

Attributes on an `<rvt-*>` element, such as `size` and `tone`, are valid HTML: the HTML standard allows any attribute on a custom element.

Rivet also defines two global attributes for native elements. They use the standard `data-*` prefix, so they are valid HTML:

- `data-rvt-part`, for [parts](#parts)
- `data-rvt-util`, for [utilities](#utility-attributes)

Prefer a custom element or a native attribute. Do not add other global attributes.

### Utility attributes

Utilities apply a single, reusable style to an element, such as spacing, layout, or visually hiding content. Apply them with the `data-rvt-util` attribute. Separate multiple utilities with spaces.

```html
<a href="/account" data-rvt-util="sr-only">Account</a>
```

Prefer a component when one covers the need. Use utilities for adjustments that components do not handle, such as the spacing and layout.

Each utility is documented in its own folder under `utilities/`. For example, see [sr-only.md](../utilities/sr-only/sr-only.md) for when to use `data-rvt-util="sr-only"` instead of `<rvt-sr-only>`.

## Semantics

Use [HTML elements that have implicit ARIA roles](https://www.w3.org/TR/html-aria/#docconformance) ("semantic HTML") rather than pairing generic elements with the `role` attribute. For example, do this:

```html
<nav></nav>

<button type="button">Save</button>
```

Rather than this:

```html
<div role="navigation"></div>

<div role="button" tabindex="0">Save</div>
```

Do not add a `role` attribute to an `<rvt-*>` element. The native elements inside it provide the semantics.

## Composition

Each component expects a specific structure of native HTML inside it. This tight coupling of HTML and CSS limits customization, but it provides guardrails and simplifies the implementation.

For example, do this:

```html
<nav aria-label="Pagination">
	<rvt-pagination>
		<ul>
			<li>
				<a href="?page=1" rel="prev">
					<rvt-sr-only>Previous page</rvt-sr-only>
				</a>
			</li>
			<li>
				<a href="?page=1"> <rvt-sr-only>Page</rvt-sr-only> 1 </a>
			</li>
			<li>
				<a aria-current="page" href="?page=2">
					<rvt-sr-only>Page</rvt-sr-only> 2
				</a>
			</li>
			<li>
				<a href="?page=3" rel="next">
					<rvt-sr-only>Next page</rvt-sr-only>
				</a>
			</li>
		</ul>
	</rvt-pagination>
</nav>
```

Rather than this Rivet v2 markup:

```html
<nav aria-label="Pagination" role="navigation">
	<ul class="rvt-pagination">
		<li class="rvt-pagination__item">
			<a href="?page=1" aria-label="Go to previous page">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M9.737.854 3.69 8l6.047 7.146 1.526-1.292L6.31 8l4.953-5.854L9.737.854Z"
					/>
				</svg>
			</a>
		</li>
		<li class="rvt-pagination__item">
			<a href="?page=1" aria-label="Page 1">1</a>
		</li>
		<li class="rvt-pagination__item">
			<a href="?page=2" aria-label="Page 2" aria-current="page">2</a>
		</li>
		<li class="rvt-pagination__item">
			<a href="?page=3" aria-label="Page 3">3</a>
		</li>
		<li class="rvt-pagination__item">
			<a href="?page=3" aria-label="Go to next page">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M6.263 15.146 12.31 8 6.263.854 4.737 2.146 9.69 8l-4.953 5.854 1.526 1.292Z"
					/>
				</svg>
			</a>
		</li>
	</ul>
</nav>
```

## Parts

Some parts of a component cannot be identified by their semantics alone. For example, the month, day, and year of a calendar tile are all short pieces of text with no matching HTML element. Give these parts a `data-rvt-part` attribute that names their role in the component.

For example, do this:

```html
<rvt-cal>
	<span data-rvt-part="month">Nov</span>
	<span data-rvt-part="day">30</span>
	<span data-rvt-part="year">2026</span>
</rvt-cal>
```

Rather than this Rivet v2 markup:

```html
<div class="rvt-cal">
	<span class="rvt-cal__month">Nov</span>
	<span class="rvt-cal__day">30</span>
	<span class="rvt-cal__year">2026</span>
</div>
```

Follow these rules when naming parts:

- Use semantics first. Use `data-rvt-part` only when no native element or attribute identifies the part, the way `rel` identifies previous and next links in pagination.
- Put `data-rvt-part` on whichever element fits the content. For short text, use `<span>`.
- `data-rvt-part` can be on any descendant of the component, not only a direct child.
- Name parts for what the content is, not how it looks (`month`, not `large-text`). Names are lowercase and kebab-case.
- Each component's `.metadata.js` file lists the part names it supports. The linter flags any other names.

## Animation

Do not animate components. This includes CSS transitions. State changes, such as hover and focus, happen instantly.

Rivet prioritizes accessibility. Motion can make some people dizzy or nauseous, and it can distract others from the task at hand. There are many unknowns about how to animate in a way that works for every audience, and respecting `prefers-reduced-motion` does not cover everyone who is affected. Avoiding animation is a safe way to keep the experience consistent and usable.

If a design spec calls for animation, such as a fade on hover, leave it out.

The exception is the [loader](loader/), which animates to give active feedback that something is happening. Without motion, people cannot tell a loading process from a stalled one.

## Why v3 is class-less

Rivet v2 is built on [BEM-style CSS classes](https://www.getbem.com/), such as `rvt-pagination` and `rvt-pagination__item`. v3 moves away from classes toward custom elements that style the native HTML inside them.

Classes can be added to any element, so they cannot guarantee the right structure. For example, nothing prevented the following v2 markup. It looks the same as the documented pagination markup above, but it loses the `<nav>` landmark and the list semantics that tell screen reader users how many pages there are:

```html
<div aria-label="Pagination" role="navigation">
	<div class="rvt-pagination">
		<div class="rvt-pagination__item">
			<a href="?page=1" aria-label="Go to previous page">
				<svg><!-- … --></svg>
			</a>
		</div>
		<div class="rvt-pagination__item">
			<a href="?page=1" aria-label="Page 1">1</a>
		</div>
		<!-- … -->
	</div>
</div>
```

Even the documented v2 markup adds `role="navigation"` to `<nav>`, which already has that role.

In v3, the styling only applies to the expected structure, and the linter verifies it: `<rvt-pagination>` must be inside a labeled `<nav>`, contain a `<ul>`, and mark at most one link with `aria-current="page"`.

v3 also replaces the `aria-label` on each link with hidden text in `<rvt-sr-only>`. An `aria-label` overrides the link's visible text, while `<rvt-sr-only>` adds to it, so what screen readers announce stays in sync with what is displayed.

v3 relies on native attributes to simplify styling. For example, the [`rel` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel) in the pagination component describes how each link relates to the current page. Because the relationship is in the markup, the component displays the correct icon automatically, so you no longer paste inline SVGs:

| `rel` value | Icon             |
| ----------- | ---------------- |
| `first`     | `chevrons-left`  |
| `prev`      | `chevron-left`   |
| `next`      | `chevron-right`  |
| `last`      | `chevrons-right` |

The linter flags any `<svg>` inside `<rvt-pagination>` and suggests the matching `rel` value instead.

Because v3 components do not use classes, this makes it easy to tell what Rivet provides from what your team added. `rvt-*` elements and `data-rvt-*` attributes are Rivet, and classes are yours.

## Checklist for a new or migrated component

1. Create a folder named after the element, without the `rvt-` prefix.
2. Write the `.metadata.js` file: elements, attributes, permitted content, and required ancestors and descendants.
3. Use semantic HTML inside the element. Do not add a `role` to the `<rvt-*>` element.
4. Do not add [animation](#animation), including transitions.
5. Add `data-rvt-part` to parts that semantics cannot identify, and list the part names in the metadata.
6. Add any v2 classes the component replaces to `deprecatedClasses`, with a `replacement` where one exists.
7. Use the shared attributes (`intent`, `name`, `size`, `spacing`, `tone`, `trait`, `type`) before adding new ones.
8. Write `.test.js` cases for valid and invalid markup.
9. Add `.astro` examples for the sandbox.
10. Write the `.md` file.
