import { describe, expect, it } from "vitest";

import {
	canShowFloatingWebcamPreview,
	canToggleFloatingWebcamPreview,
} from "./floatingWebcamPreview";

describe("canShowFloatingWebcamPreview", () => {
	it("shows the floating preview when it was requested and support is known", () => {
		expect(canShowFloatingWebcamPreview(true, true)).toBe(true);
		expect(canShowFloatingWebcamPreview(false, true)).toBe(false);
		expect(canShowFloatingWebcamPreview(true, null)).toBe(false);
	});

	it("shows the preview in the expanded HUD when passthrough is unavailable (Linux)", () => {
		expect(canShowFloatingWebcamPreview(true, false)).toBe(true);
		expect(canShowFloatingWebcamPreview(false, false)).toBe(false);
	});
});

describe("canToggleFloatingWebcamPreview", () => {
	it("keeps the toggle visible on every platform", () => {
		expect(canToggleFloatingWebcamPreview(null)).toBe(true);
		expect(canToggleFloatingWebcamPreview(true)).toBe(true);
		expect(canToggleFloatingWebcamPreview(false)).toBe(true);
	});
});
