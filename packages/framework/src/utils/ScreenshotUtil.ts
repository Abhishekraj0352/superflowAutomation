import { Page } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';
import { Logger } from './Logger';
import { DateUtil } from './DateUtil';

export class ScreenshotUtil {
  private static readonly logger = new Logger('ScreenshotUtil');
  private static readonly outputDir = 'test-results/screenshots';

  static async capture(page: Page, name: string, fullPage = true): Promise<string> {
    fs.mkdirSync(path.resolve(process.cwd(), this.outputDir), { recursive: true });
    const filename = `${name}_${DateUtil.timestamp()}.png`;
    const filePath = path.join(this.outputDir, filename);
    await page.screenshot({ path: filePath, fullPage });
    this.logger.info(`Screenshot saved: ${filePath}`);
    return filePath;
  }

  static async captureElement(page: Page, selector: string, name: string): Promise<string> {
    fs.mkdirSync(path.resolve(process.cwd(), this.outputDir), { recursive: true });
    const filename = `${name}_${DateUtil.timestamp()}.png`;
    const filePath = path.join(this.outputDir, filename);
    await page.locator(selector).screenshot({ path: filePath });
    this.logger.info(`Element screenshot saved: ${filePath}`);
    return filePath;
  }
}
