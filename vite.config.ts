import { fileURLToPath } from 'node:url'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // '' prefix = read every var, not just VITE_*. The token stays server-side (never in the client bundle).
  const env = loadEnv(mode, process.cwd(), '')
  const devtoolsToken = env.DEVTOOLS_AUTH_TOKEN?.trim()

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
      // Browser token remembered in .env.local (gitignored) → no approval prompt after restarts.
      clientAuthTokens: devtoolsToken ? [devtoolsToken] : [],
    },
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] })
    ],
  }
})
