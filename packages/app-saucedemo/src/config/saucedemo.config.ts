import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

/**
 * SauceDemo app config — reads SAUCEDEMO_* env vars only.
 * Never touches shared framework config.
 */
export const saucedemoConfig = {
  baseURL: process.env.SAUCEDEMO_BASE_URL ?? 'https://www.saucedemo.com',
  username: process.env.SAUCEDEMO_USERNAME ?? '',
  password: process.env.SAUCEDEMO_PASSWORD ?? '',
} as const;
