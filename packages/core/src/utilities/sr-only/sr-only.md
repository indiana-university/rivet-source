# Screen reader only utility

The `data-rvt-util="sr-only"` attribute visually hides a native element while keeping it available to screen readers. If the element is focusable, it becomes visible when it receives focus, so keyboard users can see where they are.

Use this utility only when the element itself should be hidden. To hide text inside an element, use the [`<rvt-sr-only>` component](../../components/sr-only/sr-only.md) instead.

## When to use it

### Focusable elements

Use the utility when the element is interactive and needs to receive focus, such as a link or button.

```html
<a href="/account" data-rvt-util="sr-only">Account</a>
```

### Elements that require a specific parent

Use the utility when the element cannot be wrapped because HTML requires a specific parent. For example, `<caption>` must be a direct child of `<table>`, and `<legend>` must be the first child of `<fieldset>`. Putting `<rvt-sr-only>` inside the element does not help either, because the element itself still renders.

```html
<table>
	<caption data-rvt-util="sr-only">
		Course schedule
	</caption>
	…
</table>
```

## When not to use it

- Do not use it to hide text inside an element. Use `<rvt-sr-only>` instead.
- Do not hide content that sighted users also need. If the content is useful to everyone, show it.
- Do not use it to hide content from everyone. Use the `hidden` attribute instead.

## Source code

The styles for both this utility and the `<rvt-sr-only>` component are defined in `sr-only.css` in this folder.
