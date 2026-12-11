# Principles

These principles guide decisions about Rivet. Use them when options seem equally good or when a choice is debated. Each principle includes an example of a decision it settled.

## Standards over shortcuts

Follow established standards, even when a nonstandard approach could be more convenient for developers.

Standards are documented, widely understood, and supported by tools Rivet does not control, such as validators, sanitizers, browsers, and frameworks. A shortcut has to be explained, and anyone who does not know the explanation has to second-guess it.

### Example: `data-rvt-util` instead of `rvt-util`

Rivet needed attributes that apply directly to native elements, such as visually hiding a link. The first proposal was a short, custom attribute:

```html
<a href="/account" rvt-util="sr-only">Account</a>
```

It is easy to type, and popular libraries such as Alpine.js, Angular, and htmx use similar attributes. But the HTML standard only allows custom attributes that start with `data-`. The W3C validator flags `rvt-util` as an error. In contrast, [HTML-validate](https://html-validate.org/), which Rivet uses for linting, does not check for unknown attributes, so it does not catch this.

We chose the standard form instead:

```html
<a href="/account" data-rvt-util="sr-only">Account</a>
```

It is longer, but it is valid HTML. Developers recognize the `data-` prefix immediately and know what it does, without wondering whether it is allowed.

### In practice

- Accept extra typing and verbosity when they are the cost of following a standard.
- Do not assume something is valid because one tool accepts it. Check the standard.
- Choose a nonstandard approach only when no standard covers the need, and document why.

## Adding a principle

Add a principle when a decision is debated and the reasoning is likely to apply again. Each principle should include:

- a short name that states the preference (_this_ over _that_)
- a one-sentence summary
- why it matters
- an example of a decision it settled
- what it looks like in practice
