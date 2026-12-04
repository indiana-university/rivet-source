/*
 * Copyright (C) 2018 The Trustees of Indiana University
 * SPDX-License-Identifier: BSD-3-Clause
 */

export const themes = ["normal", "info", "success", "warning", "danger"];

export const tones = ["normal", "strong"];

/*
 * Rivet 3 took the tone from the tag and the theme from the class, so
 * .rvt-badge--info meant an outlined badge on <span> and a solid one on
 * <strong>. The class alone cannot say which, and deprecated-class matches
 * on the class alone, so each entry offers both replacements.
 *
 * .rvt-badge--secondary never had a rule behind it, but the demos used it
 * 12 times, so markup copied from them carries it.
 */

export const deprecatedClasses = [
	{
		class: "rvt-badge",
		replacement: ["<rvt-badge>", `<rvt-badge tone="strong">`],
	},
	{
		class: "rvt-badge--danger",
		replacement: [
			`<rvt-badge theme="danger">`,
			`<rvt-badge theme="danger" tone="strong">`,
		],
	},
	{
		class: "rvt-badge--info",
		replacement: [
			`<rvt-badge theme="info">`,
			`<rvt-badge theme="info" tone="strong">`,
		],
	},
	{
		class: "rvt-badge--secondary",
		replacement: "<rvt-badge>",
	},
	{
		class: "rvt-badge--success",
		replacement: [
			`<rvt-badge theme="success">`,
			`<rvt-badge theme="success" tone="strong">`,
		],
	},
	{
		class: "rvt-badge--warning",
		replacement: [
			`<rvt-badge theme="warning">`,
			`<rvt-badge theme="warning" tone="strong">`,
		],
	},
];

export const elements = {
	"rvt-badge": {
		attributes: {
			theme: {
				enum: themes,
			},
			tone: {
				enum: tones,
			},
		},
		flow: true,
		permittedContent: ["@phrasing"],
		phrasing: true,
	},
};
