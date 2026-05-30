import { EnvironmentConfig } from './EnvironmentConfig';

export interface TestConfig {
  baseURL: string;
  browser: string;
  headless: boolean;
  defaultTimeout: number;
  navigationTimeout: number;
  viewport: { width: number; height: number };
  testEnv: string;
  screenshotOnFailure: boolean;
}

export function buildTestConfig(baseURL: string): TestConfig {
  return {
    baseURL,
    browser: EnvironmentConfig.browser,
    headless: EnvironmentConfig.headless,
    defaultTimeout: EnvironmentConfig.defaultTimeout,
    navigationTimeout: EnvironmentConfig.navigationTimeout,
    viewport: EnvironmentConfig.viewport,
    testEnv: EnvironmentConfig.testEnv,
    screenshotOnFailure: EnvironmentConfig.screenshotOnFailure,
  };
}
