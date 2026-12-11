import type { Compiler, RspackOptions, RspackPluginInstance } from '@rspack/core'
import { createRequire, isBuiltin } from 'node:module'
import process from 'node:process'
import * as rspackCore from '@rspack/core'
import ansis from 'ansis'
import { getPackageDepList, vfs } from '../utils/index.js'

const require = createRequire(import.meta.url)

export interface CompilerOptions {
  cwd: string
  isEsm?: boolean
  entryFile: string
  plugins: RspackPluginInstance[]
  alias?: Record<string, false | string | (string | false)[]>
  watch?: boolean
}

export function createCompiler(
  options: CompilerOptions,
  callback: (result: { code: string; externals: string[] }) => Promise<void> | void,
): Compiler | null {
  // `watch` stays out of the options handed to `rspack()`: the compiler is started below with
  // `compiler.watch()` / `compiler.run()`, and `rspack(options)` without a callback warns when
  // `watch` is set.
  const { watch, ...rspackOptions } = resolveRspackOptions(options)
  const isWatch = watch === true

  async function handler(err: Error | null, stats?: rspackCore.Stats): Promise<void> {
    const id = '[rspack:mock]'
    const logError = (...args: any[]): void => {
      if (stats) {
        stats.compilation.getLogger(id).error(...args)
      } else {
        console.error(ansis.red(id), ...args)
      }
    }

    if (err) {
      logError(err.stack ?? err)
      if ('details' in err) {
        logError(err.details)
      }
      return
    }

    if (stats?.hasErrors()) {
      const info = stats.toJson()
      logError(info.errors)
    }
    const code = vfs.readFileSync('/output.js', 'utf-8') as string
    const externals: string[] = []

    if (!isWatch) {
      const modules = stats?.toJson().modules ?? []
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
  return new Promise((resolve) => {
    createCompiler({ ...options, watch: false }, (result) => {
      resolve(result)
    })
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
