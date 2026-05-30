import * as path from 'path';

export const superflowConfig = {
  baseUrl: process.env.SUPERFLOW_BASE_URL ?? 'https://app.usesuperflow.com',
  storageState: process.env.SUPERFLOW_STORAGE_STATE ?? path.resolve(__dirname, '../../../../auth.json'),
  routes: {
    home: '/home',
    analytics: '/analytics',
    agents: '/agents',
    askAi: '/ask-ai',
    users: '/users',
    settings: '/settings',
  },
} as const;
