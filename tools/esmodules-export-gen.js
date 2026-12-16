#!/usr/bin/env node

'use strict';

const path = require('path');
const fs = require('fs');
const common = require('../common');

const OUTPUT_PATH = path.join(__dirname, '../common.mjs');

const lines = [
  '// This is an automaticaly generated file. DO NOT MODIFY MANUALLY.',
  "import common from './common.js';",
  '',
  'export default common;',
  '',
  ...Object.keys(common).map(
    (name) => `export const ${name} = common.${name};`,
  ),
  '',
];

fs.writeFileSync(OUTPUT_PATH, lines.join('\n'));
console.log('Successfully generated ECMAScript Modules export file.');
