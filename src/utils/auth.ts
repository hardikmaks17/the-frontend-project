import { TOKEN_KEY } from "./constants";

/**
 * Retrieves the authentication token from local storage.
 *
 * @function getAuthToken
 * @returns {string | null} The stored auth token if it exists, otherwise `null`.
 *
 * @example
 * const token = getAuthToken();
 * if (token) {
 *   // Use the token for authenticated requests
 * }
 */
export const getAuthToken = (): string | null => {
  const token = window.localStorage.getItem(TOKEN_KEY);
  return token;
};
