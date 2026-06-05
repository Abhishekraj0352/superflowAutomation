// Expected data for Platform dropdown navigation tests

export interface PlatformItem {
  name: string;
  href: string;
  description: string;
  section: 'Scale' | 'Automation';
}

export const platformDropdownData: PlatformItem[] = [
  // Scale
  {
    name: 'Multi-Entity Consolidation',
    href: '/scale/multi-entity-accounting-software',
    description: 'Manage unlimited subsidiaries',
    section: 'Scale',
  },
  {
    name: 'Multiple Currencies',
    href: '/scale/multi-currency-accounting-software',
    description: 'Connect to 13,000+ banks',
    section: 'Scale',
  },
  {
    name: 'Audit Readiness',
    href: '/scale/audit-and-compliance',
    description: 'Safeguard with Al-driven, always-on auditing',
    section: 'Scale',
  },
  {
    name: 'Integrations',
    href: '/scale/accounting-integrations',
    description: 'Access 13.000+ native integrations',
    section: 'Scale',
  },
  {
    name: 'Financial Workflow',
    href: '/scale/financial-workflow-software',
    description: 'Build GL that fits your business',
    section: 'Scale',
  },
  {
    name: 'Reporting & Analytics',
    href: '/scale/financial-reporting-software',
    description: 'Get AI insights and generate custom reports',
    section: 'Scale',
  },
  {
    name: 'Planning & Budgeting',
    href: '/scale/budgeting-and-planning-software',
    description: 'Flexible, real-time financial planning',
    section: 'Scale',
  },
  {
    name: 'Multi-Book',
    href: '/scale/multi-book-accounting-software',
    description: 'Parallel ledgers across GAAP, IFRS, and tax reporting',
    section: 'Scale',
  },
  {
    name: 'Treasury Management',
    href: '/scale/treasury-management-software',
    description: 'Streamline cash flow and liquidity control',
    section: 'Scale',
  },
  // Automation
  {
    name: 'AI Accounting Software',
    href: '/scale/ai-accounting-software',
    description: 'Put your close on autopilot',
    section: 'Automation',
  },
  {
    name: 'General Ledger',
    href: '/core-financials/general-ledger-software',
    description: 'Secure, automate, and customize your full GL',
    section: 'Automation',
  },
  {
    name: 'Automation',
    href: '/scale/automated-accounting-software',
    description: 'Speed up your monthly close',
    section: 'Automation',
  },
  {
    name: 'Implementation & Migration',
    href: '/implementation-and-migration',
    description: 'Go live in 24 hours',
    section: 'Automation',
  },
  {
    name: 'DualEntry API',
    href: 'https://docs.dualentry.com/developers/guides',
    description: 'Build your own automations',
    section: 'Automation',
  },
];
