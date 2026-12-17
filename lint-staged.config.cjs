module.exports = {
  '*.{ts,tsx}': 'oxlint --type-aware --deny-warnings --fix',
  '**/*.ts?(x)': () => 'tsc -p tsconfig.json',
};
