// Expected data for Resources dropdown navigation tests

export interface ResourceItem {
  name: string;
  href: string;
  section: 'Learn' | 'Tools' | 'Connect';
}

export const resourcesDropdownData: ResourceItem[] = [
  // Learn
  { name: 'Blog', href: '/blog', section: 'Learn' },
  { name: 'Building DualEntry', href: '/building-dualentry', section: 'Learn' },
  // Tools
  { name: 'ERP Cost Calculator', href: '/erp-implementation-cost-calculator', section: 'Tools' },
  { name: 'AI Model Benchmark', href: '/accounting-ai-benchmark', section: 'Tools' },
  // Connect
  { name: 'Careers', href: '/careers', section: 'Connect' },
  { name: 'Press', href: '/press', section: 'Connect' },
  { name: 'Become a Partner', href: '/partners', section: 'Connect' },
];
