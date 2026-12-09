// Without mouse passthrough (Linux) the HUD window grows to fit the preview instead
// of covering the whole work area, so the preview can still be shown there.
export function canShowFloatingWebcamPreview(
	requested: boolean,
	hudOverlayMousePassthroughSupported: boolean | null,
): boolean {
	return requested && hudOverlayMousePassthroughSupported !== null;
}

export function canToggleFloatingWebcamPreview(
	_hudOverlayMousePassthroughSupported: boolean | null,
): boolean {
	return true;
}
