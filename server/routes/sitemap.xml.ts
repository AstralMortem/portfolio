export default defineEventHandler(async (event) => {
  const projects = await queryCollection(event, 'projects').all()
  const { public: { siteUrl } } = useRuntimeConfig(event)
  const urls = ['', ...projects.map(project => project.path)].flatMap(path => [path || '/', `/uk${path}`].map((loc, i, pair) => `  <url>
    <loc>${siteUrl}${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${pair[0]}"/>
    <xhtml:link rel="alternate" hreflang="uk" href="${siteUrl}${pair[1]}"/>
  </url>`))
  setHeader(event, 'content-type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
})
