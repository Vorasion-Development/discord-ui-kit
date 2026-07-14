import { defineConfig } from 'tsdown'

export default defineConfig({
  attw: {
    enabled: true,
    level: 'error',
    profile: 'esm-only',
  },
  dts: {
    tsgo: true,
  },
  entry: ['./src/index.ts'],
  exports: {
    enabled: true,
    packageJson: true,
  },
  publint: {
    enabled: true,
    level: 'error',
  },
  unbundle: true,
})
