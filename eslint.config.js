'use strict';

const init = require('eslint-config-metarhia');

module.exports = [
  {
    ignores: ['coverage/**', 'dist/**', 'lib/unicode-categories.js'],
  },
  ...init,
  {
    rules: {
      'no-invalid-this': 'off',
      'no-unused-private-class-members': 'off',
      'prefer-object-has-own': 'off',
      quotes: ['error', 'single', { avoidEscape: true }],
    },
  },
  {
    files: ['common.mjs'],
    languageOptions: {
      sourceType: 'module',
    },
  },
];
