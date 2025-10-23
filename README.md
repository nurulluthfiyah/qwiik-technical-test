# Qwiik Technical Test - Playwright + CucumberJS (JavaScript)

## Quick start (Windows)

1. Extract the ZIP and open PowerShell in the project folder.
2. Install dependencies:
   ```
   npm install
   ```
3. Install Playwright browsers:
   ```
   npx playwright install
   ```
4. Set your GoREST token (PowerShell):
   ```
   $env:GOREST_TOKEN="5a0d73bdf9ed6b4451315fcde8a918db6a6465c9315b122f67877bcbba817e87e"
   ```
5. Run all tests (CucumberJS will run UI tests and the API script is separate):
   ```
   npm test
   ```
   The UI tests are configured to run **non-headless** so browser windows will appear.
6. Run API test only:
   ```
   npm run api
   ```
7. Generate HTML report (after `npm test` produced `reports/report.json`):
   ```
   npm run generate-report
   ```
   Output HTML: `reports/report.html`

## Notes
- The UI tests target https://www.saucedemo.com
- API example targets https://gorest.co.in (requires API token)
- This project uses JavaScript 