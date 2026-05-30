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

---

## Installation

```bash
npm install
npx playwright install chromium firefox   # or: npx playwright install (all)
cp .env.example .env                       # fill in credentials
```

---

## Configuration

Each app has its own env var prefix. Never share credentials between apps.

| Variable | Default | Description |
|---|---|---|
| `SAUCEDEMO_BASE_URL` | `https://www.saucedemo.com` | SauceDemo URL |
| `SAUCEDEMO_USERNAME` | _(required)_ | SauceDemo login |
| `SAUCEDEMO_PASSWORD` | _(required)_ | SauceDemo password |
| `THEINTERNET_BASE_URL` | `https://the-internet.herokuapp.com` | The Internet URL |
| `THEINTERNET_USERNAME` | _(required)_ | The Internet login |
| `THEINTERNET_PASSWORD` | _(required)_ | The Internet password |
| `HEADLESS` | `true` | Run headless |
| `DEFAULT_TIMEOUT` | `30000` | Element timeout (ms) |

---

## Running Tests

```bash
# All smoke tests (all apps, all browsers)
npx playwright test tests/smoke/

# Single app
npx playwright test tests/smoke/saucedemo.smoke.spec.ts
npx playwright test tests/smoke/theinternet.smoke.spec.ts

# Single app, single browser project
npx playwright test --project=saucedemo-chromium
npx playwright test --project=theinternet-chromium

# Legacy specs
npx playwright test tests/specs/

# Headed mode
npx playwright test tests/smoke/ --headed

# Debug mode
npx playwright test tests/smoke/saucedemo.smoke.spec.ts --debug

# View HTML report
npx playwright show-report
```

---

## Smoke Test Coverage

### SauceDemo (14 tests)
- Login page renders
- Valid login → inventory page
- Locked-out user error
- Invalid credentials error
- Inventory shows 6 products
- Sort Z→A reorders correctly
- Sort price low→high orders correctly
- Add to cart → badge updates
- Cart page shows added product
- Add 2 products → badge shows 2
- Remove product → badge clears
- Logout → login page

### The Internet (11 tests)
- Home page loads with links
- Form Authentication link present
- Login page renders
- Valid login → secure area + flash
- Invalid credentials → error flash
- Logout → login page
- Checkbox 1 initially unchecked, checkbox 2 checked
- Check checkbox 1
- Uncheck checkbox 2
- Select dropdown Option 1
- Select dropdown Option 2

---

## Adding a New Application

See `extended-repo/app-onboarding-template.md` for the full step-by-step guide.

Short version:
1. Create `src/apps/<appname>/` with config, data, pages, flows, fixtures
2. Add `APPNAME_*` vars to `.env`
3. Add a project to `playwright.config.ts`
4. Write `tests/smoke/<appname>.smoke.spec.ts`

**Rule:** Never import app-specific code into `src/core/`, `src/actions/`, `src/assertions/`, `src/utils/`, or `src/fixtures/`.

---

## Framework Extension Points

| What | Where |
|---|---|
| New page object | `src/apps/<app>/pages/` |
| New reusable component | `src/components/` |
| New reusable utility | `src/utils/` |
| New app fixture | `src/apps/<app>/fixtures/` |
| New app config | `src/apps/<app>/config/` |
| New app test data | `src/apps/<app>/data/` |

---

## Type Checking & Linting

```bash
npm run typecheck
npm run lint
npm run lint:fix
npm run format
```
