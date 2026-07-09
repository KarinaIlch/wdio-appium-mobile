# Mobile Automation with WebdriverIO, Appium & BrowserStack

## Overview

This project is a mobile automation testing framework built with **WebdriverIO**, **Appium**, and **TypeScript** for testing a native Android application.

The framework follows the **Page Object Model (POM)** design pattern and supports local execution as well as cloud execution using BrowserStack.

---

## Project Objectives

- Automate testing of a native Android application.
- Implement automated UI test scenarios.
- Configure multiple test reporters.
- Support local and BrowserStack execution.
- Build a scalable and maintainable test automation framework.

---

## Application Under Test

**Google Clock** (Android Native Application)

The automated test suite covers the following application modules:

- Alarm
- Clock
- Bedtime
- Stopwatch
- Timer

---

## Technologies Used

- WebdriverIO
- Appium
- TypeScript
- Mocha
- Node.js
- BrowserStack
- Allure Reporter
- JUnit Reporter
- JSON Reporter

---

## Project Structure

```text
.
├── config/
├── reporters/
│   ├── allure-results/
│   ├── json-results/
│   └── junit-results/
│
├── test/
│   ├── pageobjects/
│   └── specs/
│
├── scripts/
├── logs/
├── package.json
└── README.md
```

---

## Test Suites

The project includes automated UI tests for the following Google Clock modules:

- Alarm
- Clock
- Bedtime
- Stopwatch
- Timer

---

## Features

- Native Android application testing
- WebdriverIO + Appium integration
- TypeScript support
- Page Object Model (POM)
- BrowserStack support
- Multiple test reporters
- Screenshot capture on test failure
- Modular project architecture

---

## Test Reports

The framework generates multiple report formats:

- **Allure Report**
- **JUnit Report**
- **JSON Report**

Generated reports are stored in the `reporters` directory.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/wdio-appium-bs-main.git
```

Install dependencies:

```bash
npm install
```

---

## Running Tests

Run tests locally:

```bash
npm run test
```

Run tests on BrowserStack:

```bash
npm run test:browserstack
```

---

## Requirements

- Node.js
- Android Studio
- Android Emulator or Physical Device
- Appium
- Java JDK
- BrowserStack account (optional)

---

## Future Improvements

- GitHub Actions CI/CD
- Parallel test execution
- Cross-device BrowserStack testing
- Data-driven testing

