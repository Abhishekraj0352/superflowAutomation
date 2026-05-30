/**
 * @pw-mono/framework — public API
 *
 * App packages import everything from this single entry point:
 *   import { BasePage, WebAssertions, Logger, ... } from '@pw-mono/framework'
 */

// Core
export { BasePage } from './core/BasePage';
export { BrowserManager } from './core/BrowserManager';
export { TestContext } from './core/TestContext';
export type { SupportedBrowser, BrowserLaunchOptions } from './core/BrowserManager';

// Config
export { EnvironmentConfig } from './config/EnvironmentConfig';
export { buildTestConfig } from './config/TestConfig';
export type { TestConfig } from './config/TestConfig';

// Constants
export { Timeouts } from './constants/Timeouts';
export { ErrorMessages } from './constants/ErrorMessages';

// Actions
export { WebActions } from './actions/WebActions';
export { WaitActions } from './actions/WaitActions';
export { ElementActions } from './actions/ElementActions';

// Assertions
export { WebAssertions } from './assertions/WebAssertions';

// Utils
export { Logger } from './utils/Logger';
export { FileUtil } from './utils/FileUtil';
export { RandomDataUtil } from './utils/RandomDataUtil';
export { DateUtil } from './utils/DateUtil';
export { ScreenshotUtil } from './utils/ScreenshotUtil';
export { ApiUtil } from './utils/ApiUtil';
export type { ApiResponse } from './utils/ApiUtil';
export type { LogLevel } from './utils/Logger';
