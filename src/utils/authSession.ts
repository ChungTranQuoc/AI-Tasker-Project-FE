const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";
const LEGACY_PERSIST_KEY = "persist:root";

const getSessionStorage = () =>
  typeof window === "undefined" ? null : window.sessionStorage;

const getLocalStorage = () =>
  typeof window === "undefined" ? null : window.localStorage;

export function clearLegacyAuthPersistence() {
  const storage = getLocalStorage();

  storage?.removeItem(ACCESS_TOKEN_KEY);
  storage?.removeItem(REFRESH_TOKEN_KEY);
  storage?.removeItem(LEGACY_PERSIST_KEY);
}

export function getAccessToken() {
  return getSessionStorage()?.getItem(ACCESS_TOKEN_KEY) ?? null;
}

export function getRefreshToken() {
  return getSessionStorage()?.getItem(REFRESH_TOKEN_KEY) ?? null;
}

export function setAuthTokens(accessToken: string, refreshToken: string) {
  const storage = getSessionStorage();

  storage?.setItem(ACCESS_TOKEN_KEY, accessToken);
  storage?.setItem(REFRESH_TOKEN_KEY, refreshToken);
  clearLegacyAuthPersistence();
}

export function clearAuthTokens() {
  const storage = getSessionStorage();

  storage?.removeItem(ACCESS_TOKEN_KEY);
  storage?.removeItem(REFRESH_TOKEN_KEY);
  clearLegacyAuthPersistence();
}
