# Cypress Advanced Framework

An advanced **Cypress + TypeScript** automation framework with Page Object Model, API + UI tests, Allure reporting, Docker, and GitHub Actions CI/CD.

## 🚀 Features
- Cypress + TS
- Page Object Model (POM)
- UI + API test coverage
- Allure reporting
- Config & Faker test data
- Dockerized for CI/CD
- ESLint + Prettier
- Test tagging (`@smoke`, `@api`, `@regression`)

## 🛠 Setup
```bash
npm install
```

## ▶ Run Tests
```bash
npm test
```

Run only smoke:
```bash
npx cypress run --env grepTags=@smoke
```

## 📊 Allure Report
```bash
npm run report
```

## 🐳 Docker
```bash
docker build -t cypress-tests .
docker run --rm cypress-tests
```

## 🔄 GitHub Actions
CI runs Cypress tests on push/pull requests and uploads Allure results as artifacts.
