/*
 * Copyright (C) 2018 The Trustees of Indiana University
 * SPDX-License-Identifier: BSD-3-Clause
 */

import { expect, test } from "vitest";
import "html-validate/vitest";
import { deprecatedClasses, elements } from "./link.metadata.js";

test("attributes", async () => {
	const { attributes } = elements["rvt-link"];
	for (const value of attributes.type.enum) {
		await expect(`<rvt-link type="${value}"></rvt-link>`).toBeValid();
	}
	for (const attr of Object.keys(attributes).filter((a) => a !== "type")) {
		for (const value of attributes[attr].enum) {
			await expect(
				`<rvt-link type="action" ${attr}="${value}"></rvt-link>`,
			).toBeValid();
		}
	}
	await expect(`<rvt-link type="action" size="sm"></rvt-link>`).toBeInvalid();
	await expect(
		`<rvt-link type="action" size="extra-large"></rvt-link>`,
	).toBeInvalid();
	await expect(
		`<rvt-link type="action" size="small medium"></rvt-link>`,
	).toBeInvalid();
});

test("size, tone, and trait require type action", async () => {
	for (const attr of ["size", "tone", "trait"]) {
		const value = elements["rvt-link"].attributes[attr].enum[0];
		await expect(`<rvt-link ${attr}="${value}"></rvt-link>`).toBeInvalid();
		for (const type of ["skip", "social"]) {
			await expect(
				`<rvt-link type="${type}" ${attr}="${value}"></rvt-link>`,
			).toBeInvalid();
		}
	}
});

test("icons", async () => {
	for (const type of ["action", "skip", "social"]) {
		await expect(`
			<rvt-link type="${type}">
				<a href="/">
					Go
					<rvt-icon name="arrow-right"></rvt-icon>
				</a>
			</rvt-link>
		`).toBeInvalid();
	}
});

test("icon only", async () => {
	await expect(`
		<rvt-link type="action" trait="icon-only">
			<a href="/">
				<rvt-sr-only>Biology program details</rvt-sr-only>
			</a>
		</rvt-link>
	`).toBeValid();
	await expect(`
		<rvt-link type="action">
			<a href="/">
				Read more
				<rvt-sr-only>about admissions</rvt-sr-only>
			</a>
		</rvt-link>
	`).toBeValid();
	// No visible text, but missing the trait
	await expect(`
		<rvt-link type="action">
			<a href="/">
				<rvt-sr-only>Biology program details</rvt-sr-only>
			</a>
		</rvt-link>
	`).toBeInvalid();
	// The trait, but with visible text
	await expect(`
		<rvt-link type="action" trait="icon-only">
			<a href="/">
				Read more
				<rvt-sr-only>about admissions</rvt-sr-only>
			</a>
		</rvt-link>
	`).toBeInvalid();
	// Visible text nested in another element
	await expect(`
		<rvt-link type="action" trait="icon-only">
			<a href="/"><span>Read more</span></a>
		</rvt-link>
	`).toBeInvalid();
	// The trait, but no label at all
	await expect(`
		<rvt-link type="action" trait="icon-only">
			<a href="/"></a>
		</rvt-link>
	`).toBeInvalid();
	await expect(`
		<rvt-link type="action" trait="icon-only stretch">
			<a href="/">
				<rvt-sr-only>Biology program details</rvt-sr-only>
			</a>
		</rvt-link>
	`).toBeInvalid();
	// Social links have no visible text and do not use the trait
	await expect(`
		<rvt-link type="social">
			<a href="https://www.instagram.com/iubloomington">
				<rvt-sr-only>IU Bloomington on Instagram</rvt-sr-only>
			</a>
		</rvt-link>
	`).toBeValid();
});

test("deprecated classes", async () => {
	const deprecatedButtonClasses = deprecatedClasses.map((dc) => dc.class);
	for (const _class of deprecatedButtonClasses) {
		await expect(`
			<a class="${_class}" href="?">Call to action</a>
		`).toBeInvalid();
	}
});

test("flow", async () => {
	await expect(`<div><rvt-link></rvt-link></div>`).toBeValid();
});

test("phrasing", async () => {
	await expect(`<span><rvt-link></rvt-link></span>`).toBeValid();
});

test("required descendants", async () => {
	await expect(`
		<rvt-link>
			<a></a>
		</rvt-link>
	`).toBeValid();
	await expect(`
		<rvt-link>
			<button type="button">Go</button>
		</rvt-link>
	`).toBeInvalid();
	await expect(`
		<rvt-link>
			<span></span>
		</rvt-link>
	`).toBeInvalid();
	await expect(`
		<rvt-link>
			<a></a>
			<a></a>
		</rvt-link>
	`).toBeInvalid();
});
