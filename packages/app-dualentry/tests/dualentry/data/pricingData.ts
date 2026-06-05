// Expected data for Pricing page tests

export const pricingPageData = {
  url: '/pricing',
  expectedUrlPattern: /.*pricing.*/,
};

export interface PricingPlan {
  name: string;
  description: string;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'DualEntry',
    description: 'For finance teams needing control, live visibility, and audit-readiness',
    features: [
      'Unlimited users, transactions, classifications, and currencies',
      'Up to 3 entites',
      'All core accounting features',
      'Limited revenue recognition modules',
    ],
  },
  {
    name: 'DualEntry Plus',
    description: 'For growing teams looking to scale across international entities',
    features: [
      'Up to 20 entites',
      'Entity Add‑On',
      'Multi‑Currency Consolidation',
    ],
  },
  {
    name: 'DualEntry Ultra',
    description: 'For larger teams preparing for IPO, handling more finance complexity',
    features: [
      'Unlimited entites',
      'Advanced revenue recognition modules',
      'Financial planning and dynamic allocations',
      'SAML authentication method',
    ],
  },
];
