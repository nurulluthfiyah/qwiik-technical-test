module.exports = {
  default: {
    require: ['step/**/*.js'], // lokasi file step 
    format: ['progress', 'json:reports/report.json'],
  }
};
