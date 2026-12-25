import path from 'node:path';

import { fixupPluginRules } from '@eslint/compat';
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { includeIgnoreFile } from 'eslint/config';
import importPlugin from 'eslint-plugin-import';
import importNewlines from 'eslint-plugin-import-newlines';
import packageJson from 'eslint-plugin-package-json';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sortKeysFix from 'eslint-plugin-sort-keys-fix';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import uiPlugin from './eslint/plugins/ui.js';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');
const importFixed = fixupPluginRules(importPlugin);
const sortKeysFixPlugin = fixupPluginRules({
  meta: { name: 'eslint-plugin-sort-keys-fix', version: '1.1.2' },
  rules: sortKeysFix.rules,
});

export default tseslint.config(
  includeIgnoreFile(gitignorePath),
  {
    ignores: [
      '.svelte-kit/**',
      'build/**',
      'dist/**',
      'node_modules/**',
      'vite.config.js.timestamp-*',
      'vite.config.ts.timestamp-*',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...svelte.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      'no-undef': 'off',
    },
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        extraFileExtensions: ['.svelte'],
        parser: tseslint.parser,
        projectService: true,
      },
    },
  },
  {
    files: ['**/*.{ts,mts,cts,svelte,js,mjs,cjs}'],
    plugins: {
      '@stylistic': stylistic,
      import: importFixed,
      'import-newlines': importNewlines,
      'simple-import-sort': simpleImportSort,
      'sort-keys-fix': sortKeysFixPlugin,
      ui: uiPlugin,
    },
    rules: {
      '@stylistic/member-delimiter-style': [
        'error',
        {
          multiline: { delimiter: 'semi', requireLast: true },
          singleline: { delimiter: 'semi', requireLast: true },
        },
      ],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/space-infix-ops': 'error',
      '@typescript-eslint/array-type': [
        'error',
        { default: 'generic', readonly: 'generic' },
      ],
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unused-private-class-members': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'comma-dangle': ['error', 'always-multiline'],
      'eol-last': 'error',
      'import-newlines/enforce': [
        'error',
        {
          allowBlankLines: false,
          forceSingleLine: true,
          items: 2,
          'max-len': 120,
          semi: true,
        },
      ],
      'import/no-deprecated': 'warn',
      'import/no-duplicates': 'error',
      indent: ['error', 2, { SwitchCase: 1 }],
      'keyword-spacing': [
        'error',
        {
          overrides: {
            for: { after: false },
            function: { after: false },
            if: { after: false },
            switch: { after: false },
            while: { after: false },
          },
        },
      ],
      'no-console': 'warn',
      'no-debugger': 'warn',
      'no-multi-spaces': 'error',
      'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0 }],
      'no-trailing-spaces': 'error',
      'no-unused-private-class-members': 'off',
      'no-useless-assignment': 'off',
      'object-curly-spacing': ['error', 'always'],
      quotes: ['error', 'single', { avoidEscape: true }],
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': 'error',
      'sort-keys-fix/sort-keys-fix': 'error',
      'space-before-function-paren': [
        'error',
        {
          anonymous: 'never',
          asyncArrow: 'always',
          named: 'never',
        },
      ],
      'svelte/html-quotes': ['error', { prefer: 'single' }],
      'ui/no-nullish-in-ui-expression': 'error',
    },
  },
  {
    files: ['**/*.svelte'],
    rules: {
      indent: 'off',
      'svelte/indent': [
        'error',
        {
          alignAttributesVertically: false,
          indent: 2,
          switchCase: 1,
        },
      ],
    },
  },
  {
    files: ['src/shadcn/**/*.svelte'],
    rules: {
      'svelte/no-navigation-without-resolve': 'off',
    },
  },
  {
    files: ['src/stores/app/app.store.svelte.ts'],
    rules: {
      'import/no-deprecated': 'off',
    },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  packageJson.configs.recommended,
  {
    files: ['package.json'],
    rules: {
      'package-json/require-attribution': 'off',
      'package-json/require-description': 'off',
      'package-json/require-exports': 'off',
      'package-json/require-files': 'off',
      'package-json/require-license': 'off',
      'package-json/require-repository': 'off',
      'package-json/require-sideEffects': 'off',
      'package-json/require-type': 'off',
      'package-json/restrict-dependency-ranges': [
        'error',
        {
          rangeType: 'pin',
        },
      ],
      'package-json/sort-collections': 'off',
    },
  },
);
