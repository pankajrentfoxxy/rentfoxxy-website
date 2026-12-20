/**
 * Persistence for the auto-opening inquiry popup.
 *
 * The popup opens on every full page load (a reload or a fresh visit), but not
 * on in-app navigation, because the provider mounts only once per load.
 * Once a visitor has submitted a quotation request it stops appearing.
 */
const KEY = "rentfoxxy:inquiry-popup";

type State = { status: "submitted"; at: number };

function read(): State | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as State) : null;
  } catch {
    return null;
  }
}

export function shouldShowPopup(): boolean {
  return read()?.status !== "submitted";
}

export function markInquirySubmitted() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ status: "submitted", at: Date.now() } satisfies State));
  } catch {
    /* storage unavailable (private mode) — fail silently */
  }
}
