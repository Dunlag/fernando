import { createHash } from 'node:crypto'
import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { applyPalette, PALETTES } from './src/data/palettes.ts'

// Picks the colours before the first paint: an inline script at the end of <head>, hashed by the CSP below
const palette = (): Plugin => ({
  name: 'palette',
  transformIndexHtml: () => [
    { tag: 'script', children: `(${applyPalette})(${JSON.stringify(PALETTES)})`, injectTo: 'head' },
  ],
})

// Build-only CSP: the dev server needs inline scripts (React refresh preamble) that a strict policy would block.
// Hashes every inline <script> of the final HTML so no 'unsafe-inline' is needed for scripts.
const csp = (): Plugin => ({
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const hashes = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
        (m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`,
      )
      const policy = [
        "default-src 'self'",
        `script-src 'self' ${hashes.join(' ')}`,
        "style-src 'self'",
        "font-src 'self'",
        "img-src 'self' data:",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
        "object-src 'none'",
      ].join('; ')
      return html.replace('<head>', `<head>\n  <meta http-equiv="Content-Security-Policy" content="${policy}" />`)
    },
  },
})

export default defineConfig({
  plugins: [react(), palette(), csp()],
  base: '/fernando/',
  test: { environment: 'jsdom' },
})
