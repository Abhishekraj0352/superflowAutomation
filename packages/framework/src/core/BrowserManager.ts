import { Browser, BrowserContext, BrowserType, chromium, firefox, webkit, Page } from '@playwright/test';
import { EnvironmentConfig } from '../config/EnvironmentConfig';
import { Logger } from '../utils/Logger';

export type SupportedBrowser = 'chromium' | 'firefox' | 'webkit';

export interface BrowserLaunchOptions {
  browserName?: SupportedBrowser;
  headless?: boolean;
  slowMo?: number;
  viewport?: { width: number; height: number };
  storageStatePath?: string;
}

export class BrowserManager {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private readonly logger = new Logger('BrowserManager');

  async launch(options: BrowserLaunchOptions = {}): Promise<Browser> {
    const browserType = this.resolveBrowserType(
      options.browserName ?? (EnvironmentConfig.browser as SupportedBrowser),
    );
    this.logger.info(`Launching ${options.browserName ?? EnvironmentConfig.browser}`);
    this.browser = await browserType.launch({
      headless: options.headless ?? EnvironmentConfig.headless,
      slowMo: options.slowMo ?? EnvironmentConfig.slowMo,
    });
    return this.browser;
  }

  async createContext(options: BrowserLaunchOptions = {}): Promise<BrowserContext> {
    if (!this.browser) await this.launch(options);
    const contextOptions: Parameters<Browser['newContext']>[0] = {
      viewport: options.viewport ?? EnvironmentConfig.viewport,
    };
    if (options.storageStatePath) contextOptions.storageState = options.storageStatePath;
    this.context = await this.browser!.newContext(contextOptions);
    return this.context;
  }

  async newPage(options: BrowserLaunchOptions = {}): Promise<Page> {
    if (!this.context) await this.createContext(options);
    return this.context!.newPage();
  }

  async close(): Promise<void> {
    await this.context?.close();
    await this.browser?.close();
    this.context = null;
    this.browser = null;
    this.logger.info('Browser closed');
  }

  private resolveBrowserType(name: SupportedBrowser): BrowserType {
    const map: Record<SupportedBrowser, BrowserType> = { chromium, firefox, webkit };
    const type = map[name];
    if (!type) throw new Error(`Unsupported browser: "${name}". Use chromium, firefox, or webkit.`);
    return type;
  }
}
