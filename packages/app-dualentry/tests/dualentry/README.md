# DualEntry Test Suite

This directory contains the Page Object Model implementation for DualEntry website testing.

## Structure

```
tests/dualentry/
├── pages/
│   ├── BasePage.ts          # Contains common Header and Footer elements
│   ├── HomePage.ts          # Extends BasePage, handles home-specific logic
│   ├── ProductsPage.ts      # Extends BasePage, handles products-specific logic
│   ├── PricingPage.ts       # Extends BasePage, handles pricing-specific logic
│   └── index.ts             # Exports all page objects
└── specs/
    ├── home.spec.ts         # Home page specific tests
    ├── products.spec.ts     # Products page specific tests
    ├── pricing.spec.ts      # Pricing page specific tests
    └── navigation.spec.ts   # Cross-page navigation tests
```

## Key Features

### BasePage Class
- **Header Elements**: Logo, navigation links (Products, Platform, Customers, Resources, Pricing), Login, Schedule Demo
- **Footer Elements**: Newsletter subscription, Privacy Policy, Terms of Use links
- **Common Methods**: `navigateToPricing()`, `subscribeToNewsletter()`, `verifyHeaderIsVisible()`

### Page-Specific Classes
Each page class extends `BasePage` and inherits all common header/footer functionality while adding page-specific elements and methods.

### Test Organization
- **Page-specific tests**: Focus on individual page functionality
- **Navigation tests**: Test cross-page interactions and consistency
- **Inheritance validation**: Verify common elements work across all pages

## Usage Example

```typescript
import { HomePage } from '../pages/HomePage';

test('example test', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
  
  // Use inherited header functionality
  await homePage.verifyHeaderIsVisible();
  await homePage.navigateToPricing();
  
  // Use page-specific functionality
  await homePage.submitHeroDemoRequest('test@example.com');
});
```

## Benefits

1. **Code Reusability**: Common header/footer logic is written once in BasePage
2. **Maintainability**: Changes to common elements only need to be made in one place
3. **Consistency**: All pages use the same locators and methods for common elements
4. **Scalability**: Easy to add new pages by extending BasePage
5. **Clear Separation**: Page-specific logic is isolated in respective page classes