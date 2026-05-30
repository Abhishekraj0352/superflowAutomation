export const ErrorMessages = {
  ELEMENT_NOT_VISIBLE: (selector: string) =>
    `Element "${selector}" was expected to be visible but was not found.`,
  ELEMENT_STILL_VISIBLE: (selector: string) =>
    `Element "${selector}" was expected to be hidden but is still visible.`,
  TEXT_MISMATCH: (expected: string, actual: string) =>
    `Text mismatch — expected: "${expected}", actual: "${actual}".`,
  URL_MISMATCH: (expected: string, actual: string) =>
    `URL mismatch — expected to contain: "${expected}", actual: "${actual}".`,
  NAVIGATION_FAILED: (url: string) => `Navigation to "${url}" failed or timed out.`,
  LOGIN_FAILED: 'Login failed — check credentials or page state.',
  TIMEOUT: (action: string) => `Timed out waiting for: ${action}`,
} as const;
