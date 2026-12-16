/*
 * Copyright (C) 2018 The Trustees of Indiana University
 * SPDX-License-Identifier: BSD-3-Clause
 */

export const deprecatedClasses = [
	{
		class: "rvt-cta",
		replacement: `<rvt-link type="action">`,
	},
	{
		class: "rvt-cta--button",
		replacement: `<rvt-link type="action" tone="strong">`,
	},
	{
		class: "rvt-skip-link",
		replacement: `<rvt-link type="skip">`,
	},
	{
		class: "rvt-social-link",
		replacement: `<rvt-link type="social">`,
	},
	{
		class: "rvt-social-link--bluesky",
		replacement: `<rvt-link type="social">`,
	},
	{
		class: "rvt-social-link--facebook",
		replacement: `<rvt-link type="social">`,
	},
	{
		class: "rvt-social-link--instagram",
		replacement: `<rvt-link type="social">`,
	},
	{
		class: "rvt-social-link--linkedin",
		replacement: `<rvt-link type="social">`,
	},
	{
		class: "rvt-social-link--youtube",
		replacement: `<rvt-link type="social">`,
	},
	{
		class: "rvt-social-link--x",
		replacement: `<rvt-link type="social">`,
	},
];

function allowedOnlyWithAction(node) {
	if (node.getAttribute("type") !== "action") {
		return `only allowed when [type="action"]`;
	}
	return null;
}

function allowedTrait(node, attr) {
	const notAction = allowedOnlyWithAction(node);
	if (notAction) {
		return notAction;
	}
	const tokens = typeof attr === "string" ? attr.split(/\s+/) : [];
	if (tokens.includes("icon-only") && tokens.includes("stretch")) {
		return `"icon-only" and "stretch" cannot be combined`;
	}
	return null;
}

export const elements = {
	"rvt-link": {
		attributes: {
			size: {
				allowed: allowedOnlyWithAction,
				enum: ["small", "medium", "large", "x-large"],
			},
			tone: {
				allowed: allowedOnlyWithAction,
				enum: ["normal", "strong", "subtle"],
			},
			trait: {
				allowed: allowedTrait,
				enum: ["icon-only", "stretch"],
				list: true,
			},
			type: {
				enum: ["action", "skip", "social"],
			},
		},
		flow: true,
		phrasing: true,
	},
};

export const requiredDescendants = [
	{
		element: "rvt-link",
		required: [
			{
				query: `> *`,
				not: ["a"],
				max: 0,
			},
			{
				query: `a`,
				max: 1,
			},
			{
				query: `rvt-icon`,
				max: 0,
				message: `Remove <rvt-icon>. The link sets its icon from the href`,
			},
		],
	},
];

export const iconOnly = [
	{
		element: `rvt-link[type="action"]`,
		content: `a`,
	},
];
