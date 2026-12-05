import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    ignores: ['.next/**', 'out/**', 'dist/**', 'build/**', 'next-env.d.ts', '.data/**'],
  },
]);

export default eslintConfig;
