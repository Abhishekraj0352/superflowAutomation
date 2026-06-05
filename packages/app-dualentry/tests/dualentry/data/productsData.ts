// Expected data for Products dropdown navigation tests

export interface ProductItem {
  name: string;
  href: string;
  description: string;
  section: 'Core Financials' | 'Advanced Accounting';
}

export const productsDropdownData: ProductItem[] = [
  // Core Financials
  {
    name: 'General Ledger',
    href: '/core-financials/general-ledger-software',
    description: 'Secure, automate, and customize your full GL',
    section: 'Core Financials',
  },
  {
    name: 'Accounts Receivable',
    href: '/core-financials/accounts-receivable-automation',
    description: 'Manage incoming payments effortlessly',
    section: 'Core Financials',
  },
  {
    name: 'Accounts Payable',
    href: '/core-financials/accounts-payable-automation',
    description: 'Automate vendor payments smoothly',
    section: 'Core Financials',
  },
  {
    name: 'Cash Management',
    href: '/core-financials/cash-flow-management-software',
    description: 'Get global cash visibility faster',
    section: 'Core Financials',
  },
  {
    name: 'Tax Management',
    href: '/core-financials/tax-management-software',
    description: 'Take the pain out of global tax compliance',
    section: 'Core Financials',
  },
  {
    name: 'Purchase Order Management',
    href: '/core-financials/purchase-order-software',
    description: 'Streamline purchasing and approvals',
    section: 'Core Financials',
  },
  {
    name: 'Account Reconciliation',
    href: '/core-financials/account-reconciliation-software',
    description: 'Speedup end-to-end reconciliation',
    section: 'Core Financials',
  },
  {
    name: 'Close Management',
    href: '/core-financials/close-management-software',
    description: 'Close faster and with more accuracy',
    section: 'Core Financials',
  },
  {
    name: 'Order Management',
    href: '/core-financials/purchase-order-software',
    description: 'Simplify order-to-cash processes',
    section: 'Core Financials',
  },
  {
    name: 'Account Allocation Automation',
    href: '/scale/cost-allocation-software',
    description: 'Speed up end-to-end reconciliation',
    section: 'Core Financials',
  },
  {
    name: 'Approval Workflows',
    href: '/scale/approval-workflow-software',
    description: 'Close faster and with more accuracy',
    section: 'Core Financials',
  },
  // Advanced Accounting
  {
    name: 'Revenue Recognition',
    href: '/core-financials/revenue-recognition-software',
    description: 'Accelerate revenue recognition with AI',
    section: 'Advanced Accounting',
  },
  {
    name: 'Prepaid Amortization',
    href: '/scale/prepaid-accrual-accounting-software',
    description: 'Save time on amortization and avoid errors',
    section: 'Advanced Accounting',
  },
  {
    name: 'Subscription Billing',
    href: '/core-financials/subscription-management-software',
    description: 'Automate recurring billing processes',
    section: 'Advanced Accounting',
  },
  {
    name: 'Fixed Assets Management',
    href: '/core-financials/fixed-asset-management-software',
    description: 'Control the entire asset lifecycle',
    section: 'Advanced Accounting',
  },
];
