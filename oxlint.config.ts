import type { OxlintConfig } from 'oxlint'
import config from '@pengzhanbo/oxc-config/oxlint'

const oxlintConfig: OxlintConfig = config({
  env: { node: true },
  node: [
    'src',
    'examples/rspack-starter/mock',
    'examples/rsbuild-starter/mock',
    'examples/rsbuild-starter/rsbuild.config.ts',
  ],
  settings: {
    jsdoc: {
      tagNamePreference: {
        type: 'type',
      },
    },
  },
})

export default oxlintConfig
