import { defineConfig } from '@playwright/test'

const url = 'http://127.0.0.1:4174'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: url },
  webServer: { command: 'npm run dev -- --port 4174 --strictPort', url },
})
