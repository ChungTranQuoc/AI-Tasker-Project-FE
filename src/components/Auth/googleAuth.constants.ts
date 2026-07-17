export type GoogleAuthIntent =
  | "login"
  | "register-client"
  | "register-expert";

export const GOOGLE_AUTH_INTENT_KEY = "googleAuthIntent";

export const isGoogleAuthIntent = (
  value: string | null,
): value is GoogleAuthIntent =>
  value === "login" ||
  value === "register-client" ||
  value === "register-expert";

export const getStoredGoogleAuthIntent = () => {
  const intent = window.sessionStorage.getItem(GOOGLE_AUTH_INTENT_KEY);

  return isGoogleAuthIntent(intent) ? intent : null;
};

export const clearStoredGoogleAuthIntent = () => {
  window.sessionStorage.removeItem(GOOGLE_AUTH_INTENT_KEY);
};
