import React from '@vitejs/plugin-react'
import jotaiDebugLabel from 'jotai/babel/plugin-debug-label'
import jotaiReactRefresh from 'jotai/babel/plugin-react-refresh'
import * as path from 'node:path'
import Unocss from 'unocss/vite'
import type { UserConfig, Plugin } from 'vite'
import { defineConfig, loadEnv } from 'vite'
import { AntdResolve, createStyleImportPlugin } from 'vite-plugin-style-import'
import nodeProxySetup from './scripts/nodeProxySetup'
import { Constants } from './src/utils/constants'

export default defineConfig(async ({ mode }) => {
  process.env = loadEnv(mode, process.cwd(), '')

  // Setting up node proxy for developing in Huawei intranet
  nodeProxySetup()

  // Proxy for connecting to AppCube Services
  const { APPCUBE_DOMAIN } = process.env

  const proxy = {
    target: APPCUBE_DOMAIN,
    changeOrigin: true,
  }

  const baseConfig: UserConfig = {
    base: './',
    build: {
      outDir: 'build',
      rollupOptions: {
        output: {
          entryFileNames: `[name].js`,
          chunkFileNames: `[name].js`,
          assetFileNames: ({ name }) => {
            if (/\.css$/.test(name ?? '')) {
              return 'Widget.css'
            }
            return `[name].[ext]`
          },
        },
      },
    },
    css: {
      postcss: {
        plugins: [require('postcss-nested')],
      },
      preprocessorOptions: {
        less: {
          modifyVars: {
            'link-color': '#3b82f6',
            'primary-color': '#3b82f6',
            'border-radius-base': '6px',
          },
          javascriptEnabled: true,
        },
      },
    },
    define: {
      BUILD_TIME: JSON.stringify(new Date().toLocaleString()),
    },
    envPrefix: 'APPCUBE_',
    plugins: [
      React({ babel: { plugins: [jotaiDebugLabel, jotaiReactRefresh] } }),
      Unocss(),
      createStyleImportPlugin({
        resolves: [AntdResolve()],
        libs: [
          {
            libraryName: 'antd',
            esModule: true,
            resolveStyle: (name) => `antd/es/${name}/style/index`,
          },
        ],
      }),
    ],
    resolve: {
      alias: [
        {
          find: '@/',
          replacement: `${path.resolve(__dirname, 'src')}/`,
        },
      ],
    },
    server: {
      proxy: {
        '/baas': proxy,
        '/u-route': proxy,
        '/service': proxy,
      },
    },
  }
  return baseConfig
})

const renameHtmlPlugin = (newFilename: string): Plugin | undefined => {
  if (!newFilename) return

  return {
    name: 'renameHtml',
    enforce: 'post',
    generateBundle(_, bundle) {
      const indexHtml = bundle['index.html']
      indexHtml.fileName = newFilename
    },
  }
}
