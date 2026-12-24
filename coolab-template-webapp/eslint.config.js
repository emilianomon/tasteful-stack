import { fixupPluginRules } from '@eslint/compat';
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import importPlugin from 'eslint-plugin-import';
import importNewlines from 'eslint-plugin-import-newlines';
import packageJson from 'eslint-plugin-package-json';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sortKeysFix from 'eslint-plugin-sort-keys-fix';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import uiPlugin from './eslint/plugins/ui.js';
import svelteConfig from './svelte.config.js';

const importFixed = fixupPluginRules(importPlugin);
const sortKeysFixPlugin = fixupPluginRules({
  meta: { name: 'eslint-plugin-sort-keys-fix', version: '1.1.2' },
  rules: sortKeysFix.rules,
});

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'src/sources/main-service/main-service.schemas.ts',
      'src/sources/main-service/main-service.types.ts',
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
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        extraFileExtensions: ['.svelte'],
        parser: tseslint.parser,
        projectService: true,
        svelteConfig,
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
      'import/no-deprecated': 'off',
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
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-multi-spaces': 'error',
      'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0 }],
      'no-restricted-syntax': 'off',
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
    ignores: ['src/shadcn/**'],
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
    files: ['src/shadcn/**/*.{ts,mts,cts,svelte,js,mjs,cjs}'],
    rules: {
      '@stylistic/member-delimiter-style': 'off',
      '@stylistic/semi': 'off',
      '@stylistic/space-infix-ops': 'off',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/consistent-type-assertions': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      'comma-dangle': 'off',
      'eol-last': 'off',
      'import-newlines/enforce': 'off',
      'import/no-duplicates': 'off',
      indent: 'off',
      'keyword-spacing': 'off',
      'no-multi-spaces': 'off',
      'no-multiple-empty-lines': 'off',
      'no-trailing-spaces': 'off',
      'object-curly-spacing': 'off',
      quotes: 'off',
      'simple-import-sort/exports': 'off',
      'simple-import-sort/imports': 'off',
      'sort-keys-fix/sort-keys-fix': 'off',
      'space-before-function-paren': 'off',
      'svelte/html-quotes': 'off',
      'ui/no-nullish-in-ui-expression': 'off',
    },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    files: [
      'src/**/*.{ts,mts,cts,svelte,js,mjs,cjs}',
      'src/**/*.svelte.ts',
      'src/**/*.svelte.js',
    ],
    ignores: ['src/shadcn/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              message: 'Use tailwind-variants only inside src/shadcn/**.',
              name: 'tailwind-variants',
            },
          ],
        },
      ],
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
      'package-json/restrict-dependency-ranges': ['error', {
        rangeType: 'pin',
      }],
      'package-json/sort-collections': 'off',
    },
  },
);
