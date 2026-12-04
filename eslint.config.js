const js = require('@eslint/js');
const globals = require('globals');
module.exports = [
  { ignores: ['coverage/**', 'docs/**'] },
  js.configs.recommended,
  { files: ['**/*.js'], languageOptions: { globals: globals.node } },
  { files: ['tests/**/*.js'], languageOptions: { globals: globals.jest } },
  { files: ['public/**/*.js'], languageOptions: { globals: globals.browser } }
];
