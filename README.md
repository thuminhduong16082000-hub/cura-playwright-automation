# CURA Healthcare - Playwright UI Automation Framework

Automated End-to-End (E2E) UI testing framework built with **Playwright** and **JavaScript** for the [CURA Healthcare Service](https://katalon-demo-cura.herokuapp.com/) web application.

## Key Features & Architecture
- **Page Object Model (POM):** Separates page locators and user actions (`pages/`) from test logic (`tests/`) for high maintainability.
- **Data-Driven Testing:** Externalizes appointment test datasets in JSON format (`test-data/appointments.json`) to easily scale test combinations.
- **Comprehensive Test Coverage:**
  - **Authentication Flow (`login.spec.js`):** Valid login, invalid credentials error handling, and logout session verification.
  - **Appointment Booking Flow (`booking.spec.js`):** Multi-facility & healthcare program combinations, required field validation (empty Visit Date), and end-to-end verification in Appointment History.
- **Rich Reporting & Debugging:** Built-in HTML reports, UI Mode execution, trace viewer, screenshots, and video recording on failure.

## Project Structure
```text
cura-playwright-automation/
├── pages/                  # Page Object classes (LoginPage, AppointmentPage, HistoryPage)
├── test-data/              # JSON test data files (appointments.json)
├── tests/                  # Test specifications (login.spec.js, booking.spec.js)
├── playwright.config.js    # Playwright test runner & browser configuration
└── package.json            # Project dependencies and scripts

----------------------------------------------------------------
Getting Started
Prerequisites
Node.js (v18 or higher)
npm

Installation
Bash
git clone [https://github.com/thuminhduong16082000-hub/cura-playwright-automation.git](https://github.com/thuminhduong16082000-hub/cura-playwright-automation.git)
cd cura-playwright-automation
npm install
npx playwright install
Running Tests
Bash
# Run all tests in headless mode
npx playwright test

# Run tests with interactive Playwright UI Mode
npx playwright test --ui

# Open the HTML test report
npx playwright show-report
