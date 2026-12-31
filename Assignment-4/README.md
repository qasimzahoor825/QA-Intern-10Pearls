# Assignment 4 - Playwright Automation (Daraz.pk)

Playwright UI automation project for [Daraz.pk](https://www.daraz.pk) using the Page Object Model (POM).

## Project Structure

```text
Assignment-4/
  pages/
    HomePage.js
    SearchResultsPage.js
    ProductDetailsPage.js
  tests/
    daraz.spec.js
  playwright.config.js
  package.json
  README.md
```

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm

## Setup

```bash
cd Assignment-4
npm install
npx playwright install
```

## Run Tests

```bash
# Run all tests (headless)
npm test

# Run in headed mode
npm run test:headed

# Run with Playwright UI mode
npm run test:ui

# Debug mode
npm run test:debug

# Open last HTML report
npm run report
```

## Test Coverage (Assignment Tasks)

The automated scenario in `tests/daraz.spec.js` covers:

1. **Setup Playwright Project** - Playwright config + npm scripts configured.
2. **Navigate to Daraz.pk** - Opens homepage and verifies URL/search bar.
3. **Search for "Electronics"** - Enters keyword and submits search.
4. **Apply Brand Filter** - Selects the first available brand filter and verifies filter application.
5. **Apply Price Filter (500-5000)** - Applies min/max price and verifies URL/filter state.
6. **Validate Product Count** - Counts product cards and asserts count > 0.
7. **Open Product Details Page** - Opens first product and verifies details page load.
8. **Verify Free Shipping Availability** - Checks for a Free Shipping indicator; asserts visibility when present and records availability as a test annotation.

## Page Object Model

- `pages/HomePage.js`: homepage navigation, overlay handling, search action.
- `pages/SearchResultsPage.js`: result validation, brand/price filters, product count, open product.
- `pages/ProductDetailsPage.js`: product detail validation and free-shipping check.

## Notes

- Daraz.pk is a live e-commerce site; UI locators/content (brands, shipping availability, catalog layout) can change over time.
- Tests use resilient locators and explicit waits, but occasional flakiness may occur due to network or dynamic content.
- The free-shipping check is conditional by nature of live inventory: the test asserts visibility when the indicator exists and logs when it is not present for the selected product.
