import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import security from 'eslint-plugin-security';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['build/**', '.react-router/**', 'app/paraglide/**', 'node_modules/**'],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  // `configs['recommended-latest']` is still eslintrc format in v7; the flat
  // namespace is the one that works with this config file.
  reactHooks.configs.flat.recommended,

  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },

  {
    plugins: { security },
    rules: {
      'security/detect-buffer-noassert': 'error',
      'security/detect-child-process': 'warn',
      'security/detect-disable-mustache-escape': 'error',
      'security/detect-eval-with-expression': 'error',
      'security/detect-new-buffer': 'error',
      'security/detect-no-csrf-before-method-override': 'error',
      'security/detect-non-literal-regexp': 'warn',
      'security/detect-non-literal-require': 'warn',
      'security/detect-possible-timing-attacks': 'warn',
      'security/detect-pseudoRandomBytes': 'error',
      'security/detect-unsafe-regex': 'error',
      'security/detect-bidi-characters': 'error',
      // Off — fires on any `obj[var]` access regardless of whether the key type
      // is constrained. Almost always a false positive in TypeScript.
      'security/detect-object-injection': 'off',
      // Off — fires on any fs call with a variable path, including the build
      // scripts' own output paths.
      'security/detect-non-literal-fs-filename': 'off',
    },
  },

  {
    files: ['**/*.{test,spec}.{ts,tsx}', 'scripts/**', '*.config.{ts,mjs}'],
    rules: {
      'no-console': 'off',
    },
  },

  prettier
);
