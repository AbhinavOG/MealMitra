import react from '@eslint/js/react'
import tseslint from 'typescript-eslint'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import prettierConfig from 'prettier/config.json'

import pluginTailwindcss from 'eslint-plugin-tailwindcss'

import globals from 'globals'

const eslintConfig = [
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node
      }
    },
    plugins: {
      react,
      tailwindcss: pluginTailwindcss
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'prettier/prettier': ['warn', prettierConfig]
    }
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    ...tseslint.configs.recommended
  },
  eslintPluginPrettier.configs.recommended
]

export default eslintConfig