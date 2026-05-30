import { Page, BrowserContext, Browser } from '@playwright/test';
import { TestConfig } from '../config/TestConfig';
import { Logger } from '../utils/Logger';

export class TestContext {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly browser: Browser;
  readonly config: TestConfig;
  readonly logger: Logger;

  constructor(page: Page, context: BrowserContext, browser: Browser, config: TestConfig) {
    this.page = page;
    this.context = context;
    this.browser = browser;
    this.config = config;
    this.logger = new Logger('TestContext');
  }
}
