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

export const elements = {
	"rvt-link": {
		attributes: {
			size: {
				enum: ["large", "small", "medium", "extra-large"],
			},
			tone: {
				enum: ["normal", "strong", "subtle"],
			},
			trait: {
				enum: ["stretch"],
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
		],
	},
];
