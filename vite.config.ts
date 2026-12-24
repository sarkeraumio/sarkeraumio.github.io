import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { categories, profile } from './src/data.ts'

const SITE = 'https://sarkeraumio.github.io'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// GitHub Pages only answers "200 OK" for files that exist, so write one HTML
// file per section (dist/work/<slug>.html), each with its own link preview.
function sectionPages(): Plugin {
  return {
    name: 'section-pages',
    apply: 'build',
    closeBundle() {
      const html = readFileSync('dist/index.html', 'utf8')
      const page = (path: string, title: string, description: string, image: string) =>
        html
          .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escape(description)}" />`)
          .replace('</head>', () =>
            [
              `  <link rel="canonical" href="${SITE}${path}" />`,
              `    <meta property="og:type" content="website" />`,
              `    <meta property="og:url" content="${SITE}${path}" />`,
              `    <meta property="og:title" content="${escape(title)}" />`,
              `    <meta property="og:description" content="${escape(description)}" />`,
              `    <meta property="og:image" content="${SITE}${image}" />`,
              '  </head>',
            ].join('\n'),
          )

      mkdirSync('dist/work', { recursive: true })
      for (const c of categories) {
        writeFileSync(`dist/work/${c.slug}.html`, page(`/work/${c.slug}`, `${c.title} — ${profile.name}`, c.blurb, c.previews[0]))
      }
      // Unknown addresses still get the app, which shows "Page not found".
      writeFileSync('dist/404.html', html)
      const about = html.match(/<meta name="description" content="([^"]*)"/)?.[1].replace(/&amp;/g, '&') ?? ''
      writeFileSync('dist/index.html', page('/', `${profile.name} — ${profile.headline}`, about, profile.photo))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sectionPages()],
})
