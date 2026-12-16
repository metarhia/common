'use strict';

module.exports = {
  printWidth: 80,
  singleQuote: true,
  trailingComma: 'all',
  tabWidth: 2,
  useTabs: false,
  semi: true,
  overrides: [
    {
      files: ['**/.*rc', '**/*.json'],
      options: { parser: 'json' },
    },
  ],
};
