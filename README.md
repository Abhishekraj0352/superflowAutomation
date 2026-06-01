# Playwright TypeScript Automation Framework

A production-ready, multi-application web automation framework built with Playwright and TypeScript.

The reusable framework core is completely independent of any application domain.
Each application lives in its own isolated module under `src/apps/`.

---

## Architecture

```
src/
├── core/               ← Reusable: BasePage, BaseTest, BrowserManager, TestContext
├── actions/            ← Reusable: WebActions, WaitActions, ElementActions
├── assertions/         ← Reusable: WebAssertions
├── config/             ← Reusable: EnvironmentConfig, TestConfig
├── constants/          ← Reusable: Routes, Timeouts, ErrorMessages
├── fixtures/           ← Reusable: baseFixture (for generic/legacy tests)
├── utils/              ← Reusable: Logger, FileUtil, RandomDataUtil, DateUtil, etc.
│
└── apps/
    ├── saucedemo/      ← App-specific (never imported by the framework)
    │   ├── config/     saucedemo.config.ts
    │   ├── data/       saucedemoSmokeData.json
    │   ├── pages/      SaucedemoLoginPage, InventoryPage, CartPage
    │   ├── flows/      SaucedemoLoginFlow
    │   └── fixtures/   saucedemoFixture.ts
    │
    └── theinternet/    ← App-specific (never imported by the framework)
        ├── config/     theinternet.config.ts
        ├── data/       theinternetSmokeData.json
        ├── pages/      TheInternetHomePage, TheInternetLoginPage, SecureAreaPage,
        │               CheckboxesPage, DropdownPage
        ├── flows/      TheInternetLoginFlow
        └── fixtures/   theinternetFixture.ts

tests/
├── specs/              ← Legacy/generic tests (use baseFixture)
└── smoke/
    ├── saucedemo.smoke.spec.ts
    └── theinternet.smoke.spec.ts

extended-repo/
    ├── app-onboarding-template.md   ← Step-by-step guide for adding a new app
    ├── CustomPageTemplate.ts
    ├── CustomComponentTemplate.ts
    ├── CustomUtilityTemplate.ts
    ├── smoke-test-template.ts
    └── api-client-template.ts
```
