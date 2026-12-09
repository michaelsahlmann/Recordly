/**
 * Fork build: hides every Plus upgrade button and pricing popup.
 * Unit tests set VITE_RECORDLY_PRICING_UI=true so upstream billing tests still run.
 */
export const PRICING_UI_ENABLED = import.meta.env.VITE_RECORDLY_PRICING_UI === "true";
