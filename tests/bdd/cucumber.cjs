module.exports = {
  default: {
    paths: ["features/*.feature"],
    require: ["steps/*.cjs"],
    format: ["progress", "junit:reports/cucumber.xml", "html:reports/cucumber.html"],
    parallel: 0,
  },
};
