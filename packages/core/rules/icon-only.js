import { Rule } from "html-validate";

const TEXT_NODE = 3;
const TRAIT = "icon-only";

function tokens(value) {
	return typeof value === "string" ? value.split(/\s+/).filter(Boolean) : [];
}

// Visually hidden or hidden from everyone. Checked in code because the
// html-validate selector engine does not support the `~=` operator.
function isHidden(element) {
	return (
		element.tagName === "rvt-sr-only" ||
		element.hasAttribute("hidden") ||
		tokens(element.getAttributeValue("rvt-util")).includes("sr-only") ||
		tokens(element.getAttributeValue("data-rvt-util")).includes("sr-only")
	);
}

function hasText(node) {
	return node.childNodes.some((child) =>
		child.nodeType === TEXT_NODE
			? child.textContent.trim() !== ""
			: hasText(child),
	);
}

function hasVisibleText(node) {
	return node.childNodes.some((child) =>
		child.nodeType === TEXT_NODE
			? child.textContent.trim() !== ""
			: !isHidden(child) && hasVisibleText(child),
	);
}

/**
 * Ties `trait="icon-only"` to the content it describes, because CSS cannot
 * tell whether an element has visible text.
 *
 * Options: an array of `{ element, content }`, where `element` matches the
 * component and `content` matches the descendant that holds its label, such
 * as `a` or `button`. Components without that descendant are skipped.
 */
export default class IconOnlyRule extends Rule {
	documentation() {
		return {
			description: `Require trait="${TRAIT}" exactly when a component has no visible text`,
		};
	}

	setup() {
		const configs = Array.isArray(this.options) ? this.options : [this.options];

		this.on("element:ready", (event) => {
			const node = event.target;

			for (const { element, content } of configs) {
				if (!element || !content || !node.matches?.(element)) {
					continue;
				}

				const label = node.querySelector(content);
				if (!label) {
					continue;
				}

				const isIconOnly = tokens(node.getAttributeValue("trait")).includes(
					TRAIT,
				);
				const isVisible = hasVisibleText(label);
				const tag = `<${node.tagName}>`;

				if (isIconOnly && isVisible) {
					this.report({
						node,
						message: `${tag} with trait="${TRAIT}" cannot have visible text: move the text into <rvt-sr-only>, or remove trait="${TRAIT}"`,
					});
				} else if (!isIconOnly && !isVisible) {
					this.report({
						node,
						message: `${tag} has no visible text: add trait="${TRAIT}", or add visible text`,
					});
				}

				if (isIconOnly && !hasText(label)) {
					this.report({
						node,
						message: `${tag} with trait="${TRAIT}" needs a label: add text in <rvt-sr-only>`,
					});
				}
			}
		});
	}
}
