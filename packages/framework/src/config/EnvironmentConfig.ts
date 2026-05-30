import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env from the calling package's working directory
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

/**
 * EnvironmentConfig — reads shared env vars.
 * App-specific vars (SAUCEDEMO_*, THEINTERNET_*) are read in each app's own config.
 */
export class EnvironmentConfig {
  static get browser(): string {
    return process.env.BROWSER ?? 'chromium';
  }

  static get headless(): boolean {
    return process.env.HEADLESS !== 'false';
  }

  static get slowMo(): number {
    return parseInt(process.env.SLOW_MO ?? '0', 10);
  }

  static get defaultTimeout(): number {
    return parseInt(process.env.DEFAULT_TIMEOUT ?? '30000', 10);
  }

  static get navigationTimeout(): number {
    return parseInt(process.env.NAVIGATION_TIMEOUT ?? '30000', 10);
  }

  static get viewport(): { width: number; height: number } {
    return {
      width: parseInt(process.env.VIEWPORT_WIDTH ?? '1280', 10),
      height: parseInt(process.env.VIEWPORT_HEIGHT ?? '720', 10),
    };
  }

  static get testEnv(): string {
    return process.env.TEST_ENV ?? 'qa';
  }

  static get screenshotOnFailure(): boolean {
    return process.env.SCREENSHOT_ON_FAILURE !== 'false';
  }

  /** Read an optional env variable with a fallback */
  static get(key: string, fallback = ''): string {
    return process.env[key] ?? fallback;
  }

  /** Read a required env variable — throws if missing */
  static require(key: string): string {
    const value = process.env[key];
    if (!value) {
      throw new Error(`Required environment variable "${key}" is not set. Check your .env file.`);
    }
    return value;
  }
}
