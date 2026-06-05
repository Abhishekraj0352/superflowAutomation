export const DualEntryConfig = {
  baseUrl: process.env.DUALENTRY_BASE_URL || 'https://dualentry.com',
  timeout: {
    default: 30000,
    navigation: 60000,
    assertion: 10000,
  },
  credentials: {
    username: process.env.DUALENTRY_USERNAME || '',
    password: process.env.DUALENTRY_PASSWORD || '',
    testEmail: process.env.DUALENTRY_TEST_EMAIL || 'test@example.com',
  },
  selectors: {
    // Common selectors that might be used across pages
    loadingSpinner: '[data-testid="loading-spinner"]',
    errorMessage: '[data-testid="error-message"]',
    successMessage: '[data-testid="success-message"]',
  },
  testData: {
    // Sample test data for dual entry operations
    sampleEntry: {
      description: 'Test Entry',
      amount: 100.00,
      account: 'Test Account',
    },
  },
};