/*
 * Copyright (C) 2018 The Trustees of Indiana University
 * SPDX-License-Identifier: BSD-3-Clause
 */

import { expect, test } from "vitest";
import "html-validate/vitest";
import { deprecatedClasses, intents, tones } from "./badge.metadata.js";

test("attributes", async () => {
	for (const intent of intents) {
		await expect(`<rvt-badge intent="${intent}">New</rvt-badge>`).toBeValid();
	}
	for (const tone of tones) {
		await expect(`<rvt-badge tone="${tone}">New</rvt-badge>`).toBeValid();
	}
	for (const intent of intents) {
		for (const tone of tones) {
			await expect(
				`<rvt-badge intent="${intent}" tone="${tone}">New</rvt-badge>`,
			).toBeValid();
		}
	}
	await expect(`<rvt-badge intent="brand">New</rvt-badge>`).toBeInvalid();
	await expect(
		`<rvt-badge intent="info success">New</rvt-badge>`,
	).toBeInvalid();
	await expect(`<rvt-badge tone="subtle">New</rvt-badge>`).toBeInvalid();
	await expect(`<rvt-badge tone="normal strong">New</rvt-badge>`).toBeInvalid();
});

test("deprecated classes", async () => {
	for (const { class: className } of deprecatedClasses) {
		await expect(`<span class="${className}">New</span>`).toBeInvalid();
	}
	await expect(`<strong class="rvt-badge">New</strong>`).toBeInvalid();
	await expect(
		`<span class="rvt-badge rvt-badge--info">New</span>`,
	).toBeInvalid();
});

test("flow", async () => {
	await expect(`<div><rvt-badge>New</rvt-badge></div>`).toBeValid();
});

test("permitted content", async () => {
	await expect(
		`<rvt-badge><rvt-icon name="check"></rvt-icon> Success</rvt-badge>`,
	).toBeValid();
	await expect(`<rvt-badge><a href="#">Tagged</a></rvt-badge>`).toBeValid();
	await expect(`<rvt-badge><b>New</b></rvt-badge>`).toBeValid();
	await expect(`<rvt-badge><strong>New</strong></rvt-badge>`).toBeValid();
	await expect(`<rvt-badge><div>New</div></rvt-badge>`).toBeInvalid();
	await expect(`<rvt-badge><p>New</p></rvt-badge>`).toBeInvalid();
});

test("phrasing", async () => {
	await expect(`<span><rvt-badge>New</rvt-badge></span>`).toBeValid();
	await expect(`<p><rvt-badge>New</rvt-badge></p>`).toBeValid();
	await expect(`<li><rvt-badge>New</rvt-badge></li>`).toBeValid();
});
