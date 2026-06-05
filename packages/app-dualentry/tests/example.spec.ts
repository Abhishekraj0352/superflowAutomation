import { test, expect } from '../src/fixture';

test.describe('Dual Entry - Basic Tests', () => {
  test('should load the homepage', async ({ page, logger, webAssertions }) => {
    logger.info('Starting homepage test');
    
    await page.goto('/');
    
    // Basic assertion that page loaded
    await webAssertions.expectPageToHaveTitle(/Dual Entry/i);
    
    logger.info('Homepage test completed');
  });

  test('should navigate to login page', async ({ page, logger, webActions }) => {
    logger.info('Starting login navigation test');
    
    await page.goto('/');
    
    // Example of using webActions if there's a login link
    // await webActions.clickElement('[data-testid="login-button"]');
    
    // For now, just navigate directly
    await page.goto('/login');
    
    logger.info('Login navigation test completed');
  });
});