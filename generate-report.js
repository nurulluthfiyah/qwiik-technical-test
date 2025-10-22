const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const input = 'reports/report.json';
const output = 'reports/report.html';
if (!fs.existsSync(input)) {
  console.error('Report JSON not found. Run npm test first to generate reports/report.json');
  process.exit(1);
}
const options = {
  theme: 'bootstrap',
  jsonFile: input,
  output: output,
  reportSuiteAsScenarios: true,
  launchReport: false,
  metadata: {
    "App Version":"1.0.0",
    "Test Environment": "SauceDemo",
    "Platform": process.platform
  }
};
reporter.generate(options);
console.log('HTML report generated at', output);
