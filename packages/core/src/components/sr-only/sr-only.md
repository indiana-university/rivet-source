# Screen reader only

The `<rvt-sr-only>` element visually hides text while keeping it available to screen readers. Use it for text that sighted users can infer from the layout but screen reader users need spelled out, such as "Page" before a page number.

```html
<a href="?page=2"> <rvt-sr-only>Page</rvt-sr-only> 2 </a>
```

A sighted user sees "2." A screen reader announces "Page 2."

## When to use it

Use `<rvt-sr-only>` by default whenever you need to visually hide text. Wrap only the text to hide, so the rest of the content stays visible.

`<rvt-sr-only>` should only contain text, not other elements.

## When not to use it

- Do not use it on focusable content, and do not add `tabindex` to it. To hide a link or button, use the [`data-rvt-util="sr-only"` utility](../../utilities/sr-only/sr-only.md) on the native element instead.
- Do not use it when the element to hide must stay in place because HTML requires a specific parent, such as `<caption>` or `<legend>`. Use the utility on that element instead.
- Do not hide content that sighted users also need. If the text is useful to everyone, show it.
- Do not use it to hide content from everyone. Use the `hidden` attribute instead.

## Why it is the way it is

In Rivet v2, this was a class: `<span class="rvt-sr-only">`. The v3 element is shorter, easier to read, and cannot be put on the wrong element by mistake.

## Source code

The styles are shared with the utility and defined in `utilities/sr-only/sr-only.css`.
