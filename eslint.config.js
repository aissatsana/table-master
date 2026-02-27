import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist']),

  {
    files: ['**/*.{js,jsx}'],

    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    plugins: {
      import: importPlugin,
      'simple-import-sort': simpleImportSort,
      prettier: prettierPlugin,
    },

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },

    settings: {
      'import/resolver': {
        alias: {
          map: [
            ['@', './src'],
            ['@/app', './src/app'],
            ['@/pages', './src/pages'],
            ['@/widgets', './src/widgets'],
            ['@/features', './src/features'],
            ['@/entities', './src/entities'],
            ['@/shared', './src/shared'],
          ],
          extensions: ['.js', '.jsx'],
        },
      },
    },

    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'import/order': 'off',
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // React / Next
            ['^react', '^next'],

            // NPM пакеты
            ['^@?\\w'],

            // Alias по слоям FSD
            ['^@/pages'],
            ['^@/shared'],
            ['^@/features'],
            ['^@/widgets'],
            ['^@/entities'],
            ['^@/app'],

            // Относительные
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            ['^\\./'],

            // Стили
            ['^.+\\.s?css$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
      'prettier/prettier': 'error',
    },
  },
]);
