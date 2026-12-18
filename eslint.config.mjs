// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';

export default tseslint.config(
  {
    ignores: ['dist/**', 'node_modules/**', '.astro/**', 'public/**', 'astro.config.mjs'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      'no-empty-pattern': 'warn',
    },
  },
  {
    files: ['**/*.astro'],
    rules: {
      // page scripts intentionally read the DOM before TS DOM types are widened
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  }
);
