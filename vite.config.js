import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/content/site.js'
import { PHOTO_SIZES } from './src/components/photoSizes.js'

// Writes the page title and description from site.js into index.html when the site is built,
// so link previews (LinkedIn, Slack, search engines) see them without running any JavaScript.
const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function siteMeta() {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_TITLE%', escapeHtml(site.seo.title))
        .replaceAll('%SITE_DESCRIPTION%', escapeHtml(site.seo.description))
        .replaceAll('%PHOTO%', site.hero.photo.src)
        .replaceAll('%PHOTO_SET%', `${site.hero.photo.small} 640w, ${site.hero.photo.src} 864w`)
        .replaceAll('%PHOTO_SIZES%', PHOTO_SIZES)
    },
  }
}

export default defineConfig({
  plugins: [siteMeta(), tailwindcss(), react()],
})
