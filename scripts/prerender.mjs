// Runs after `vite build`: writes the rendered site into dist/index.html so that
// search engines and AI crawlers read the full content without running JavaScript,
// and generates robots.txt, sitemap.xml and llms.txt from src/content.json.
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const SITE = "https://outside-films.cv"
const root = process.cwd()
const dist = path.join(root, "dist")
const ssr = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href)
const p = ssr.props
const services = ssr.servicesDefault
const projects = p.projects || []
const today = new Date().toISOString().slice(0, 10)

// 0. Favicons served from our own domain (Google needs a crawlable icon on the site)
const FAV = {
  "favicon.png": "https://framerusercontent.com/images/zCAd4bV4hBxXZP0AKmvOTfswFZY.png",
  "favicon-dark.png": "https://framerusercontent.com/images/ivVaJIV0OMKE5SjGi4HWi5TpA.png",
}
const favFailed = []
for (const [name, url] of Object.entries(FAV)) {
  try {
    const r = await fetch(url)
    if (!r.ok) throw new Error(String(r.status))
    fs.writeFileSync(path.join(dist, name), Buffer.from(await r.arrayBuffer()))
  } catch (e) {
    console.warn("favicon download failed, keeping remote URL:", name, e.message)
    favFailed.push(name)
  }
}

// 1. Prerendered HTML
const indexFile = path.join(dist, "index.html")
let html = fs.readFileSync(indexFile, "utf8")
const app = ssr.render()
if (!html.includes('<div id="root"></div>')) throw new Error("root div not found in dist/index.html")
for (const name of favFailed) html = html.split('"/' + name + '"').join('"' + FAV[name] + '"')
html = html.replace('<div id="root"></div>', `<div id="root">${app}</div>`)

// 2. Structured data in <head>
const ytId = (u) => (u || "").match(/[?&]v=([\w-]{11})/)?.[1]
const org = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": SITE + "/#org",
  name: "Outside Films",
  url: SITE + "/",
  logo: p.logo || undefined,
  image: "https://framerusercontent.com/images/VemZQBi8p9nB9C04ImsvN6pyN4.webp?scale-down-to=1024",
  description: p.intro,
  email: p.email,
  telephone: p.whatsapp,
  address: { "@type": "PostalAddress", addressCountry: "CV" },
  areaServed: [{ "@type": "Country", name: "Cabo Verde" }],
  founder: { "@type": "Person", name: "Jardel Barbosa" },
  employee: (p.team || []).map((t) => ({ "@type": "Person", name: t.name, jobTitle: t.role })),
  sameAs: [p.studioInstagram].filter(Boolean),
  knowsAbout: services.map((s) => s.title),
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
}
const videos = projects
  .filter((x) => ytId(x.youtube))
  .map((x) => {
    const id = ytId(x.youtube)
    return {
      "@type": "VideoObject",
      name: `${x.title} — ${x.client}`,
      description: `${x.category} (${x.year}) para ${x.client}. Produção: Outside Films, Cabo Verde.`,
      thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
      embedUrl: `https://www.youtube.com/embed/${id}`,
      url: x.youtube,
      dateCreated: x.year,
      genre: x.category,
      productionCompany: { "@id": SITE + "/#org" },
    }
  })
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    org,
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "Outside Films", inLanguage: ["pt-PT", "en"], publisher: { "@id": SITE + "/#org" } },
    ...videos,
  ],
}
const head = [
  `<link rel="canonical" href="${SITE}/" />`,
  `<meta property="og:url" content="${SITE}/" />`,
  `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
].join("\n    ")
html = html.replace("</head>", `    ${head}\n  </head>`)
fs.writeFileSync(indexFile, html)

// 3. robots.txt
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `# Outside Films — todos os motores de busca e assistentes de IA são bem-vindos.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
`
)

// 4. sitemap.xml
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod></url>
  <url><loc>${SITE}/llms.txt</loc><lastmod>${today}</lastmod></url>
</urlset>
`
)

// 5. llms.txt
const link = (x) => x.youtube || x.instagram || ""
const line = (s) => String(s || "").replace(/\s+/g, " ").trim()
const llms = `# Outside Films

> ${line(p.intro)} Videoclipes, publicidade, documentário, desporto e fotografia, com direção criativa e pós-produção próprias.

- Site: ${SITE}/
- Localização: Cabo Verde
- Email: ${p.email}
- WhatsApp: ${p.whatsapp}
- Instagram: ${p.studioInstagram}

## Sobre

${line(p.companyStory)}

## Serviços

${services.map((s) => `- **${s.title}** — ${s.text} (${s.formats})`).join("\n")}

## Equipa

${(p.team || []).map((t) => `- **${t.name}** — ${t.role}. ${line(t.bio)}`).join("\n")}

## Clientes e parceiros

${(p.clients || []).map((c) => c.name).join(", ")}

## Trabalhos

${projects.map((x) => `- [${line(x.title)} — ${line(x.client)}](${link(x)}): ${x.category}, ${x.year}.`).join("\n")}

## English

Outside Films is an audiovisual production studio in Cabo Verde (Cape Verde): music videos, commercials, documentaries, sports content and photography, plus local production services (locations, crew, logistics) for international productions. Contact: ${p.email}.
`
fs.writeFileSync(path.join(dist, "llms.txt"), llms)

console.log(`prerender: ${app.length} chars of HTML, ${videos.length} VideoObjects, robots.txt, sitemap.xml, llms.txt`)
