const reporter = require('cucumber-html-reporter');

setTimeout(() => {
  reporter.generate({
    theme: 'bootstrap',
    jsonFile: 'reports/report.json',
    output: 'reports/report.html',
    reportSuiteAsScenarios: true,
    launchReport: true,
    metadata: {
      "App Version": "1.0.0",
      "Test Environment": "Local",
      "Platform": "Windows 11 Pro",
      "Executed By": "Nurul Luthfiyah"
    }
  });
}, 1500); // kasih delay 1.5 detik biar report.json udah selesai ditulis
