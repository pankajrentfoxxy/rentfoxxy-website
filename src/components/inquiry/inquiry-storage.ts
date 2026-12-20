/**
 * Persistence for the first-visit inquiry popup.
 * Stored in localStorage so the popup appears once per browser, not on every
 * page navigation or visit.
 */
const KEY = "rentfoxxy:inquiry-popup";

/**
 * Days after a *dismissal* before the popup may show again.
 * `null` = never show again once dismissed. Submissions never re-show.
 */
export const POPUP_REMIND_AFTER_DAYS: number | null = null;

type State = { status: "dismissed" | "submitted"; at: number };

function read(): State | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as State) : null;
  } catch {
    return null;
  }
}

function write(state: State) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable (private mode) — fail silently */
  }
}

export function shouldShowPopup(): boolean {
  const s = read();
  if (!s) return true;
  if (s.status === "submitted") return false;
  if (POPUP_REMIND_AFTER_DAYS === null) return false;
  return Date.now() - s.at > POPUP_REMIND_AFTER_DAYS * 86_400_000;
}

export function markPopupDismissed() {
  if (read()?.status === "submitted") return;
  write({ status: "dismissed", at: Date.now() });
}

export function markInquirySubmitted() {
  write({ status: "submitted", at: Date.now() });
}
