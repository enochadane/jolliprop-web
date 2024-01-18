module.exports = {
  env: {
    browser: true,
    es2021: true
  },
  extends: [
    'next',
    'next/core-web-vitals',
    'eslint:recommended',
    'prettier',
    'plugin:storybook/recommended'
  ],
  overrides: [
    {
      files: ['*.stories.@(ts|tsx|js|jsx|mjs|cjs)'],
      rules: {
        // example of overriding a rule
        'storybook/hierarchy-separator': 'error'
      }
    }
  ],
  parserOptions: {
    ecmaVersion: latest,
    sourceType: module
  },
  plugins: [react],
  rules: {
    'no-var': 'error',
    semi: ['warn', 'always'],
    quotes: ['warn', 'single'],
    'no-unused-vars': 'error'
  },
  settings: {
    react: {
      version: 'detect'
    }
  }
}
