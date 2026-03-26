# Playwright Automation Framework

This repository contains a structured Playwright automation framework for both UI and API testing.

## Structure

- `ui/` - UI automation (tests, pages, utils)
- `api/` - API automation (tests, utils, test-data)
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Run UI tests:
   ```
   npx playwright test ui/tests
   ```
3. Run API tests:
   ```
   npx playwright test api/tests
   ```

---

- All code is written in TypeScript.
- Utilities and page objects are reusable and maintainable.
- API tests use Playwright's request context and AJV for schema validation.
