/*
 * Copyright (C) 2018 The Trustees of Indiana University
 * SPDX-License-Identifier: BSD-3-Clause
 */

export const intents = ["normal", "info", "success", "warning", "danger"];

export const tones = ["normal", "strong"];

export const deprecatedClasses = [
	{
		class: "rvt-badge",
		replacement: ["<rvt-badge>", `<rvt-badge tone="strong">`],
	},
	{
		class: "rvt-badge--danger",
		replacement: `<rvt-badge intent="danger" tone="strong">`,
	},
	{
		class: "rvt-badge--danger-secondary",
		replacement: `<rvt-badge intent="danger">`,
	},
	{
		class: "rvt-badge--info",
		replacement: `<rvt-badge intent="info" tone="strong">`,
	},
	{
		class: "rvt-badge--info-secondary",
		replacement: `<rvt-badge intent="info">`,
	},
	{
		class: "rvt-badge--secondary",
		replacement: "<rvt-badge>",
	},
	{
		class: "rvt-badge--success",
		replacement: `<rvt-badge intent="success" tone="strong">`,
	},
	{
		class: "rvt-badge--success-secondary",
		replacement: `<rvt-badge intent="success">`,
	},
	{
		class: "rvt-badge--warning",
		replacement: `<rvt-badge intent="warning" tone="strong">`,
	},
	{
		class: "rvt-badge--warning-secondary",
		replacement: `<rvt-badge intent="warning">`,
	},
];

export const requiredDescendants = [
	{
		element: "body",
		required: [
			{
				query: ".rvt-badge",
				not: [
					".rvt-badge--danger",
					".rvt-badge--danger-secondary",
					".rvt-badge--info",
					".rvt-badge--info-secondary",
					".rvt-badge--secondary",
					".rvt-badge--success",
					".rvt-badge--success-secondary",
					".rvt-badge--warning",
					".rvt-badge--warning-secondary",
				],
				max: 0,
				message: "Replace with <rvt-badge>",
			},
		],
	},
];

export const elements = {
	"rvt-badge": {
		attributes: {
			intent: {
				enum: intents,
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
