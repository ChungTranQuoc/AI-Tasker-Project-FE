const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";
const LEGACY_PERSIST_KEY = "persist:root";

const getLocalStorage = () =>
  typeof window === "undefined" ? null : window.localStorage;

const getSessionStorage = () =>
  typeof window === "undefined" ? null : window.sessionStorage;

export const migrateLegacyAuthStorage = () => {
  const localStorageRef = getLocalStorage();
  const sessionStorageRef = getSessionStorage();

  if (!localStorageRef || !sessionStorageRef) {
    return;
  }

  [ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY].forEach((key) => {
    const localValue = localStorageRef.getItem(key);
    const legacyValue = sessionStorageRef.getItem(key);

    if (!localValue && legacyValue) {
      localStorageRef.setItem(key, legacyValue);
    }

    if (legacyValue) {
      sessionStorageRef.removeItem(key);
    }
  });

  const localPersist = localStorageRef.getItem(LEGACY_PERSIST_KEY);
  const legacyPersist = sessionStorageRef.getItem(LEGACY_PERSIST_KEY);

  if (!localPersist && legacyPersist) {
    localStorageRef.setItem(LEGACY_PERSIST_KEY, legacyPersist);
  }

  if (legacyPersist) {
    sessionStorageRef.removeItem(LEGACY_PERSIST_KEY);
  }
};

export function getAccessToken() {
  return (
    getLocalStorage()?.getItem(ACCESS_TOKEN_KEY) ??
    getSessionStorage()?.getItem(ACCESS_TOKEN_KEY) ??
    null
  );
}

export function getRefreshToken() {
  return (
    getLocalStorage()?.getItem(REFRESH_TOKEN_KEY) ??
    getSessionStorage()?.getItem(REFRESH_TOKEN_KEY) ??
    null
  );
}

export function setAuthTokens(accessToken: string, refreshToken: string) {
  const localStorageRef = getLocalStorage();
  const sessionStorageRef = getSessionStorage();

  localStorageRef?.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorageRef?.setItem(REFRESH_TOKEN_KEY, refreshToken);
  sessionStorageRef?.removeItem(ACCESS_TOKEN_KEY);
  sessionStorageRef?.removeItem(REFRESH_TOKEN_KEY);
  sessionStorageRef?.removeItem(LEGACY_PERSIST_KEY);
}

export function clearAuthTokens() {
  const localStorageRef = getLocalStorage();
  const sessionStorageRef = getSessionStorage();

  localStorageRef?.removeItem(ACCESS_TOKEN_KEY);
  localStorageRef?.removeItem(REFRESH_TOKEN_KEY);
  sessionStorageRef?.removeItem(ACCESS_TOKEN_KEY);
  sessionStorageRef?.removeItem(REFRESH_TOKEN_KEY);
  sessionStorageRef?.removeItem(LEGACY_PERSIST_KEY);
}
