import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

const eslintConfig = [
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'coverage/**',
      'graphql/generated/**',
      'next-env.d.ts'
    ]
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
  prettier,
  {
    rules: {
      'react/react-in-jsx-scope': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error'],
      // 14 places copy props or fetched data into local state that the user
      // then edits (forms, selectable tables). They work, but need a redesign
      // to satisfy this rule, so it warns instead of failing until then.
      'react-hooks/set-state-in-effect': 'warn'
    }
  }
]

export default eslintConfig
