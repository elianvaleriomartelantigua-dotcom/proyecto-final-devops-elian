module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/app.js', 'src/db.js'],
  coverageThreshold: { global: { lines: 80, statements: 80, functions: 80, branches: 65 } }
};
