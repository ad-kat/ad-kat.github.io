// Runs after `vite build`: renders <App /> to static HTML and injects it into
// dist/index.html so crawlers that do not execute JavaScript still see content.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const target = new URL('../dist/index.html', import.meta.url)
const placeholder = '<div id="root"></div>'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  const html = render()
  const page = await readFile(target, 'utf8')
  if (!page.includes(placeholder)) throw new Error('Root placeholder not found in dist/index.html')
  await writeFile(target, page.replace(placeholder, `<div id="root">${html}</div>`))
  console.log(`Prerendered ${html.length} bytes into dist/index.html`)
} finally {
  await server.close()
}
