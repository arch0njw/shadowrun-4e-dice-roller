import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // `js/` and `css/` hold the shipped single-file app (js/app.js, css/
  // styles.css), predating this config — it keeps its own style until the
  // client port replaces it.
  { ignores: ['**/dist/**', '**/node_modules/**', 'css/**', 'js/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' },
      ],
      'max-len': ['error', { code: 110 }],
      curly: ['error', 'all'],
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
      'default-case': 'error',
      'padded-blocks': ['error', 'never'],
      'new-parens': ['error', 'always'],
      'no-array-constructor': 'error',
      'multiline-comment-style': ['error', 'starred-block'],
    },
  },
);
