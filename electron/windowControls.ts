import type { BrowserWindow } from "electron";

type ControlledWindow = Pick<
	BrowserWindow,
	| "isDestroyed"
	| "isMaximized"
	| "minimize"
	| "maximize"
	| "unmaximize"
	| "close"
	| "isFullScreen"
	| "setFullScreen"
>;

/**
 * Hyprland (and Omarchy's default rules) ignore maximize requests from apps, so
 * the maximize button does nothing there. Fullscreen requests are honored.
 */
export function shouldMaximizeAsFullScreen(env: NodeJS.ProcessEnv = process.env): boolean {
	return Boolean(env.HYPRLAND_INSTANCE_SIGNATURE);
}

export function applyWindowControl(
	win: ControlledWindow | null,
	action: unknown,
	maximizeAsFullScreen = shouldMaximizeAsFullScreen(),
): boolean {
	if (!win || win.isDestroyed()) return false;
	switch (action) {
		case "minimize":
			win.minimize();
			return true;
		case "maximize":
			if (maximizeAsFullScreen) win.setFullScreen(!win.isFullScreen());
			else if (win.isMaximized()) win.unmaximize();
			else win.maximize();
			return true;
		case "close":
			// Preserve the ordinary close event and its unsaved-project prompt.
			win.close();
			return true;
		default:
			return false;
	}
}
