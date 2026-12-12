import type { Compiler, RspackOptions, RspackPluginInstance } from '@rspack/core'
import type { Logger } from '../core/logger.js'
import { createRequire, isBuiltin } from 'node:module'
import process from 'node:process'
import * as rspackCore from '@rspack/core'
import { createLogger } from '../core/logger.js'
import { getPackageDepList, vfs } from '../utils/index.js'

const require = createRequire(import.meta.url)

export interface CompilerOptions {
  cwd: string
  isEsm?: boolean
  entryFile: string
  plugins: RspackPluginInstance[]
  alias?: Record<string, false | string | (string | false)[]>
  watch?: boolean
  logger?: Logger
}

export function createCompiler(
  options: CompilerOptions,
  callback: (result: { code: string; externals: string[] }) => Promise<void> | void,
  onError?: (error: Error) => void,
): Compiler | null {
  // `watch` stays out of the options handed to `rspack()`: the compiler is started below with
  // `compiler.watch()` / `compiler.run()`, and `rspack(options)` without a callback warns when
  // `watch` is set.
  const { watch, ...rspackOptions } = resolveRspackOptions(options)
  const isWatch = watch === true
  const logger = options.logger ?? createLogger('rspack:mock')

  function fail(message: string): void {
    logger.error(message)
    onError?.(new Error(message))
  }

  async function handler(err: Error | null, stats?: rspackCore.Stats): Promise<void> {
    if (err) {
      fail(
        [err.stack ?? err.message, 'details' in err ? String(err.details) : ''].join('\n').trim(),
      )
      return
    }

    if (!stats) {
      return
    }

    // Compilation failures leave the output file unwritten (in production mode `emitOnErrors`
    // defaults to `false`), so bail out before reading the virtual output file.
    if (stats.hasErrors()) {
      const errors = stats.toJson({ all: false, errors: true }).errors ?? []
      fail(errors.map((error) => error.message).join('\n'))
      return
    }

    if (!vfs.existsSync('/output.js')) {
      fail('compiled asset `/output.js` was not found in the virtual file system')
      return
    }

    const code = vfs.readFileSync('/output.js', 'utf-8') as string
    const externals: string[] = []

    if (!isWatch) {
      const modules = stats.toJson().modules ?? []
      const aliasList = Object.keys(options.alias ?? {}).map((key) => key.replace(/\$$/g, ''))
      for (const { name } of modules) {
        if (name?.startsWith('external')) {
          const packageName = normalizePackageName(name)
          if (!isBuiltin(packageName) && !aliasList.includes(packageName)) {
            externals.push(normalizePackageName(name))
          }
        }
      }
    }

    await callback({ code, externals })
  }

  const compiler = rspackCore.rspack(rspackOptions)

  compiler.outputFileSystem = vfs as unknown as rspackCore.OutputFileSystem

  if (!isWatch) {
    compiler.run(async (...args) => {
      await handler(...args)
      compiler.close(() => {})
    })
  } else {
    compiler.watch({}, handler)
  }
  return compiler
}

export function transformWithRspack(
  options: Omit<CompilerOptions, 'watch'>,
): Promise<{ code: string; externals: string[] }> {
  return new Promise((resolve, reject) => {
    createCompiler(
      { ...options, watch: false },
      (result) => {
        resolve(result)
      },
      reject,
    )
  })
}

function normalizePackageName(name: string): string {
  const filepath = name.replace('external ', '').slice(1, -1)
  const [scope, packageName] = filepath.split('/')
  if (filepath[0] === '@') {
    return `${scope}/${packageName}`
  }
  return scope
}

function resolveRspackOptions({
  cwd,
  isEsm = true,
  entryFile,
  plugins,
  alias,
  watch = false,
}: CompilerOptions): RspackOptions {
  const targets = ['node >= 20.0.0']
  if (alias && '@swc/helpers' in alias) {
    delete alias['@swc/helpers']
  }

  const externals = getPackageDepList(cwd)
  const externalPattern = new RegExp(`^(${externals.join('|')})($|/)`, 'i')

  return {
    mode: 'production',
    context: cwd,
    entry: entryFile,
    watch,
    target: `node${(process.versions.node || '').replace(/\.\d+$/, '')}` as 'node',
    externalsType: isEsm ? 'module' : 'commonjs2',
    externals: [externalPattern],
    resolve: {
      alias,
      extensions: ['.js', '.ts', '.cjs', '.mjs', '.json5', '.json'],
      // mock files written in TypeScript usually reference each other with `.js` specifiers
      extensionAlias: {
        '.js': ['.ts', '.js'],
        '.mjs': ['.mts', '.mjs'],
        '.cjs': ['.cts', '.cjs'],
      },
    },
    plugins,
    output: {
      library: { type: !isEsm ? 'commonjs2' : 'module' },
      filename: 'output.js',
      module: isEsm,
      path: '/',
    },
    optimization: { minimize: !watch },
    node: { __dirname: false, __filename: false },
    module: {
      rules: [
        {
          test: /\.json5?$/,
          loader: require.resolve('#json5-loader'),
          type: 'javascript/auto',
        },
        {
          test: /\.[cm]?js$/,
          use: [
            {
              loader: 'builtin:swc-loader',
              options: {
                jsc: { parser: { syntax: 'ecmascript' } },
                env: { targets },
              },
            },
          ],
        },
        {
          test: /\.[cm]?ts$/,
          use: [
            {
              loader: 'builtin:swc-loader',
              options: {
                jsc: { parser: { syntax: 'typescript' } },
                env: { targets },
              },
            },
          ],
        },
      ],
    },
  }
}
