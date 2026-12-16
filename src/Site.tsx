import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "./framer-shim"

const FONTS = "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"

const cats = ["Videoclipes", "Comerciais & Ads", "Reportagens & Documentários", "Desporto", "Cabo Verde", "Fotografia"]
const catLabel: any = {
    pt: { "Videoclipes": "Videoclipes", "Comerciais & Ads": "Publicidade", "Reportagens & Documentários": "Documentários", "Desporto": "Desporto", "Cabo Verde": "Cabo Verde", "Fotografia": "Fotografia" },
    en: { "Videoclipes": "Music videos", "Comerciais & Ads": "Advertising", "Reportagens & Documentários": "Documentaries", "Desporto": "Sport", "Cabo Verde": "Cabo Verde", "Fotografia": "Photography" },
}

const copyPT: any = {
    heroEyebrow: "OUTSIDE FILMS / CABO VERDE",
    heroIntro: "Direção criativa. Produção. Imagem.\nDa primeira ideia ao último fotograma.",
    reelButton: "Ver demo reel ↗",
    workButton: "Explorar trabalhos ↓",
    studioEyebrow: "O ESTÚDIO",
    portfolioEyebrow: "01 / PORTEFÓLIO",
    portfolioTitle: "Histórias que ficam.",
    portfolioIntro: "Pessoas, marcas e lugares.\nDiferentes histórias. O nosso olhar.",
    worksLabel: "trabalhos",
    lookEyebrow: "02 / O NOSSO OLHAR",
    lookTitle: "Há imagens\nque dizem tudo.",
    lookIntro: "Luz. Cor. Presença.\nInstantes do nosso universo.",
    galleryBack: "← Voltar ao início",
    lookCaption: "OUTSIDE FILMS / SELEÇÃO VISUAL",
    galleryButton: "Ver O Nosso Olhar ↗",
    photosLabel: "fotografias",
    clientsEyebrow: "HISTÓRIAS CONSTRUÍDAS EM CONJUNTO",
    servicesEyebrow: "03 / O QUE FAZEMOS",
    servicesTitle: "Da primeira ideia\nao último fotograma.",
    seeWork: "Ver trabalhos ↗",
    processLabel: "Como trabalhamos",
    processSteps: "Ideia, Pré-produção, Rodagem, Pós-produção, Entrega",
    aboutEyebrow: "04 / QUEM SOMOS",
    aboutTitle: "Um olhar de fora.\nUma equipa por dentro.",
    peopleLabel: "pessoas",
    bioButton: "Conhecer melhor ↗",
    storyEyebrow: "A NOSSA HISTÓRIA",
    contactEyebrow: "05 / VAMOS CRIAR",
    contactTitle: "A próxima história\npode ser a tua.",
    formTitle: "Conta-nos a tua ideia",
    formName: "Nome",
    formCompany: "Empresa",
    formEmail: "Email",
    formType: "Tipo de projeto",
    formTypes: "Publicidade, Videoclipe, Documentário, Desporto, Fotografia, Produção em Cabo Verde, Outro",
    formBudget: "Orçamento estimado (opcional)",
    formMessage: "Mensagem",
    sendWhatsApp: "Enviar por WhatsApp ↗",
    sendEmail: "Enviar por email ↗",
    mailSending: "A enviar…",
    mailSent: "Mensagem enviada. Respondemos em breve.",
    mailError: "Não foi possível enviar. Escreve-nos para",
    mailNeedEmail: "Indica o teu email para podermos responder.",
    emailCopied: "Email copiado",
    directLabel: "Contacto direto",
    footerLine: "Cabo Verde. Histórias sem fronteiras.",
    backTop: "Voltar ao início ↑",
    projectCTA: "Criar um projeto connosco ↗",
    navPortfolio: "Portefólio",
    navLook: "O Nosso Olhar",
    navAbout: "Quem somos",
    navContact: "Contacto ↗",
    allLabel: "Todos",
    lblTitle: "Título",
    lblClient: "Cliente / artista",
    lblCategory: "Categoria",
    lblYear: "Ano",
    lblLocation: "Local",
    lblCredits: "Créditos",
    watchInstagram: "Ver no Instagram ↗",
    close: "Fechar",
    prev: "Anterior",
    next: "Seguinte",
    pause: "Pausa",
    play: "Play",
    menu: "Menu",
    contactWhatsApp: "WhatsApp",
    contactEmail: "Email",
    contactStudio: "Outside Films",
    contactCreator: "Jardel Barbosa",
}
const copyEN: any = {
    heroEyebrow: "OUTSIDE FILMS / CABO VERDE",
    heroIntro: "Creative direction. Production. Cinematography.\nFrom the first idea to the final frame.",
    reelButton: "Watch demo reel ↗",
    workButton: "Explore our work ↓",
    studioEyebrow: "THE STUDIO",
    portfolioEyebrow: "01 / PORTFOLIO",
    portfolioTitle: "Stories that stay with you.",
    portfolioIntro: "People, brands and places.\nDifferent stories. Our perspective.",
    worksLabel: "projects",
    lookEyebrow: "02 / OUR PERSPECTIVE",
    lookTitle: "Some images\nsay it all.",
    lookIntro: "Light. Colour. Presence.\nMoments from our world.",
    galleryBack: "← Back to home",
    lookCaption: "OUTSIDE FILMS / VISUAL SELECTION",
    galleryButton: "Explore Our Perspective ↗",
    photosLabel: "photographs",
    clientsEyebrow: "STORIES CREATED TOGETHER",
    servicesEyebrow: "03 / WHAT WE DO",
    servicesTitle: "From the first idea\nto the final frame.",
    seeWork: "See work ↗",
    processLabel: "How we work",
    processSteps: "Idea, Pre-production, Shoot, Post-production, Delivery",
    aboutEyebrow: "04 / ABOUT US",
    aboutTitle: "An outside perspective.\nA team at its heart.",
    peopleLabel: "people",
    bioButton: "Get to know us ↗",
    storyEyebrow: "OUR STORY",
    contactEyebrow: "05 / LET’S CREATE",
    contactTitle: "The next story\ncould be yours.",
    formTitle: "Tell us about your idea",
    formName: "Name",
    formCompany: "Company",
    formEmail: "Email",
    formType: "Project type",
    formTypes: "Advertising, Music video, Documentary, Sport, Photography, Production in Cabo Verde, Other",
    formBudget: "Estimated budget (optional)",
    formMessage: "Message",
    sendWhatsApp: "Send via WhatsApp ↗",
    sendEmail: "Send via email ↗",
    mailSending: "Sending…",
    mailSent: "Message sent. We'll reply soon.",
    mailError: "We couldn't send it. Write to us at",
    mailNeedEmail: "Add your email so we can reply.",
    emailCopied: "Email copied",
    directLabel: "Direct contact",
    footerLine: "Cabo Verde. Stories without borders.",
    backTop: "Back to top ↑",
    projectCTA: "Create a project with us ↗",
    navPortfolio: "Portfolio",
    navLook: "Our Perspective",
    navAbout: "About us",
    navContact: "Contact ↗",
    allLabel: "All",
    lblTitle: "Title",
    lblClient: "Client / artist",
    lblCategory: "Category",
    lblYear: "Year",
    lblLocation: "Location",
    lblCredits: "Credits",
    watchInstagram: "Watch on Instagram ↗",
    close: "Close",
    prev: "Previous",
    next: "Next",
    pause: "Pause",
    play: "Play",
    menu: "Menu",
    contactWhatsApp: "WhatsApp",
    contactEmail: "Email",
    contactStudio: "Outside Films",
    contactCreator: "Jardel Barbosa",
}
const copyLabels: any = {
    heroEyebrow: "Selo inicial", heroIntro: "Texto inicial", reelButton: "Botão reel", workButton: "Botão trabalhos",
    studioEyebrow: "Selo estúdio", portfolioEyebrow: "Selo portefólio", portfolioTitle: "Título portefólio", portfolioIntro: "Texto portefólio", worksLabel: "Palavra trabalhos",
    lookEyebrow: "Selo Olhar", lookTitle: "Título Olhar", lookIntro: "Texto Olhar", galleryBack: "Voltar", lookCaption: "Assinatura galeria", galleryButton: "Botão galeria", photosLabel: "Palavra fotografias",
    clientsEyebrow: "Título parceiros", servicesEyebrow: "Selo serviços", servicesTitle: "Título serviços", seeWork: "Botão ver trabalhos", processLabel: "Título processo", processSteps: "Passos (separados por vírgula)",
    aboutEyebrow: "Selo equipa", aboutTitle: "Título equipa", peopleLabel: "Palavra pessoas", bioButton: "Botão biografia", storyEyebrow: "Título história",
    contactEyebrow: "Selo contactos", contactTitle: "Título contactos", formTitle: "Título formulário", formName: "Campo nome", formCompany: "Campo empresa", formEmail: "Campo email", formType: "Campo tipo", formTypes: "Tipos (separados por vírgula)", formBudget: "Campo orçamento", formMessage: "Campo mensagem", sendWhatsApp: "Botão WhatsApp", sendEmail: "Botão email", directLabel: "Título contacto direto",
    footerLine: "Frase rodapé", backTop: "Voltar ao topo", projectCTA: "Botão novo projeto",
    navPortfolio: "Menu portefólio", navLook: "Menu Olhar", navAbout: "Menu equipa", navContact: "Menu contacto", allLabel: "Filtro todos",
    lblTitle: "Rótulo título", lblClient: "Rótulo cliente", lblCategory: "Rótulo categoria", lblYear: "Rótulo ano", lblLocation: "Rótulo local", lblCredits: "Rótulo créditos", watchInstagram: "Botão Instagram",
    close: "Fechar", prev: "Anterior", next: "Seguinte", pause: "Pausa", play: "Play", menu: "Menu",
    contactWhatsApp: "Nome WhatsApp", contactEmail: "Nome email", contactStudio: "Nome IG Outside", contactCreator: "Nome IG Jardel",
}
export const servicesDefault = [
    { title: "Direção criativa", formats: "Conceito · Tratamento visual · Guião", formatsEn: "Concept · Visual treatment · Script", titleEn: "Creative direction", text: "Conceito, storytelling, tratamento visual e campanhas.", textEn: "Concept, storytelling, visual treatment and campaigns.", filter: "" },
    { title: "Publicidade", formats: "Brand film · Spot · Aftermovie · Redes sociais", formatsEn: "Brand film · Commercial · Aftermovie · Social", titleEn: "Advertising", text: "Filmes publicitários, brand films e conteúdos para redes.", textEn: "Commercials, brand films and social content.", filter: "Comerciais & Ads" },
    { title: "Música", formats: "Videoclipe · Visualizer · Live session", formatsEn: "Music video · Visualizer · Live session", titleEn: "Music", text: "Videoclipes, visualizers e performance films.", textEn: "Music videos, visualizers and performance films.", filter: "Videoclipes" },
    { title: "Documentário", formats: "Reportagem · Mini-doc · Institucional", formatsEn: "Reportage · Mini-doc · Corporate", titleEn: "Documentary", text: "Reportagens, histórias humanas e projetos culturais.", textEn: "Reportage, human stories and cultural projects.", filter: "Reportagens & Documentários" },
    { title: "Desporto", formats: "Outside Sports · Jogos e treinos · Campanhas", formatsEn: "Outside Sports · Matches and training · Campaigns", titleEn: "Sport", text: "Atletas, competições e bastidores.", textEn: "Athletes, competitions and behind the scenes.", filter: "Desporto" },
    { title: "Fotografia", formats: "Editorial · Retrato · Produto · Paisagem", formatsEn: "Editorial · Portrait · Product · Landscape", titleEn: "Photography", text: "Editorial, retrato, produto e paisagem.", textEn: "Editorial, portrait, product and landscape.", filter: "Fotografia" },
    { title: "Pós-produção", formats: "Montagem · Color grading · Som · Motion", formatsEn: "Editing · Colour grading · Sound · Motion", titleEn: "Post-production", text: "Montagem, color grading, som e motion.", textEn: "Editing, colour grading, sound and motion.", filter: "" },
    { title: "Produção em Cabo Verde", formats: "Localizações · Equipa local · Logística", formatsEn: "Locations · Local crew · Logistics", titleEn: "Production in Cabo Verde", text: "Apoio local a produções internacionais: localizações, equipa e logística.", textEn: "Local support for international productions: locations, crew and logistics.", filter: "" },
]
const teamEN: any = {
    "Jardel Barbosa": { role: "Creative direction", bio: "Develops the concept and visual language of each project, connecting the idea to the image." },
    Aldair: { role: "Camera & editing", bio: "Handles cinematography and editing, giving rhythm and continuity to the studio’s stories." },
    Eder: { role: "Production", bio: "Coordinates the preparation and production of each project, bringing together resources and crew." },
    Joana: { role: "Social media & management", bio: "Looks after social media communication and the studio’s day-to-day management." },
    Bruno: { role: "CEO / Business management", bio: "Oversees the company’s management, strategy and business development." },
}
const defaults: any = {
    headline: "Cinematografia com alma.",
    headlineEn: "Cinematography with soul.",
    intro: "Somos a Outside Films. Um estúdio de produção audiovisual em Cabo Verde que dá forma a ideias através da direção criativa, da imagem e do movimento.",
    introEn: "We are Outside Films. An audiovisual production studio in Cabo Verde bringing ideas to life through creative direction, cinematography and movement.",
    email: "outsidefilmscv@gmail.com",
    whatsapp: "+2385920520",
    studioInstagram: "https://www.instagram.com/out.side.films/",
    creatorInstagram: "https://www.instagram.com/jardel_barbosa01/",
    projects: [],
    team: [],
    clients: [],
    lookPhotos: [],
    lookEdits: [],
    services: servicesDefault,
    stats: [
        { value: "+90", label: "filmes realizados", labelEn: "films produced" },
        { value: "+45", label: "artistas e marcas", labelEn: "artists and brands" },
        { value: "+40 M", label: "visualizações no YouTube", labelEn: "YouTube views" },
    ],
    pageMode: "Início",
}

const srcOf = (x: any): string => (typeof x === "string" ? x : (x && x.src) || "")
const isFramer = (u: string) => u.indexOf("framerusercontent.com/images/") > -1
const base = (u: string) => u.split("?")[0]
const at = (u: string, w: number) => (u && isFramer(u) ? base(u) + "?scale-down-to=" + w : u)
const setOf = (x: any) => {
    const u = srcOf(x)
    if (!u) return undefined
    if (x && typeof x === "object" && x.srcSet) return x.srcSet
    return isFramer(u) ? [512, 1024, 2048].map((w) => base(u) + "?scale-down-to=" + w + " " + w + "w").join(", ") : undefined
}
const dims = (u: string): any => {
    try {
        const q = new URL(u).searchParams
        const w = Number(q.get("width")), h = Number(q.get("height"))
        return w && h ? { w, h } : null
    } catch (e) {
        return null
    }
}
const pad = (n: number, l = 2) => String(n).padStart(l, "0")
const tc = (t: number) => {
    const s = Math.floor(t)
    return pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60) + ":" + pad(Math.floor((t % 1) * 25))
}
const slugify = (s: string) =>
    (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)
const youtube = (s = "") => {
    try {
        const u = new URL(s), h = u.hostname.replace(/^www\./, "")
        const id = h === "youtu.be" ? u.pathname.slice(1) : ["youtube.com", "m.youtube.com"].indexOf(h) > -1 ? u.searchParams.get("v") || (u.pathname.match(/\/(?:shorts|embed)\/([^/]+)/) || [])[1] : null
        return id && /^[\w-]{11}$/.test(id) ? id : ""
    } catch (e) {
        return ""
    }
}
const instagram = (s = "") => {
    try {
        const u = new URL(s), m = u.pathname.match(/^\/(p|reel)\/([\w-]+)/)
        return /^(www\.)?instagram\.com$/.test(u.hostname) && m ? "https://www.instagram.com/" + m[1] + "/" + m[2] + "/" : ""
    } catch (e) {
        return ""
    }
}
const handle = (url = "") => {
    const m = String(url).match(/instagram\.com\/([^/?#]+)/)
    return m ? "@" + m[1] : url
}
export function mosaicRows(images: any[], width: number) {
    const rows: any[] = []
    const g = 6
    const per = width < 600 ? 2 : 3
    let lastH = 0
    for (let i = 0; i < images.length; i += per) {
        const items = images.slice(i, i + per).map((image: any, k: number) => ({ image, index: i + k, ratio: (image.width || 1600) / (image.height || 1067) }))
        const sum = items.reduce((a: number, b: any) => a + b.ratio, 0)
        let h = (width - g * (items.length - 1)) / sum
        if (items.length < per && lastH) h = Math.min(h, lastH)
        rows.push({ items, height: h })
        lastH = h
    }
    return rows
}

function Pic(props: any) {
    const { img, alt, sizes, className, pos, eager, onLoad } = props
    const u = srcOf(img)
    if (!u) return null
    return (
        <img
            className={className}
            src={at(u, 1600)}
            srcSet={setOf(img)}
            sizes={sizes || "100vw"}
            alt={alt !== undefined ? alt : (img && img.alt) || ""}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onLoad={onLoad}
            style={{ objectPosition: pos || "50% 50%" }}
        />
    )
}
function SH({ l, r }: any) {
    return (
        <div className="of-sh">
            <span className="mono">{l}</span>
            <i aria-hidden="true" />
            <span className="mono">{r}</span>
        </div>
    )
}
function Mosaic({ photos, open, onDims }: any) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [width, setWidth] = React.useState(1200)
    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        const update = () => setWidth(Math.max(1, el.clientWidth || 1200))
        update()
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(update)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    return (
        <div ref={ref} className="of-mosaic">
            {mosaicRows(photos, width).map((row, i) => (
                <div className="of-row" key={i} style={{ height: row.height }}>
                    {row.items.map(({ image, index, ratio }: any) => (
                        <button key={index} style={{ width: row.height * ratio }} onClick={() => open(index)} aria-label={image.alt}>
                            <Pic
                                img={image.img}
                                alt={image.alt}
                                sizes={Math.round(row.height * ratio) + "px"}
                                onLoad={(e: any) => {
                                    if (!image.width) onDims(image.src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                                }}
                            />
                        </button>
                    ))}
                </div>
            ))}
        </div>
    )
}
const iconPaths: any = {
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
}
function Icon({ kind }: any) {
    return kind === "email" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="1" />
            <path d="m3 6 9 7 9-7" />
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={iconPaths[kind]} />
        </svg>
    )
}

export default function OutsideFilms(props: any) {
    const p: any = { ...defaults }
    Object.keys(props).forEach((k) => {
        if (props[k] !== undefined && props[k] !== null) p[k] = props[k]
    })
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = React.useRef<HTMLDivElement>(null)
    const heroRef = React.useRef<HTMLElement>(null)
    const vidRef = React.useRef<HTMLVideoElement>(null)
    const tcRef = React.useRef<HTMLSpanElement>(null)
    const prevRef = React.useRef<HTMLDivElement>(null)

    const [lang, setLang] = React.useState("pt")
    React.useEffect(() => {
        try {
            if (localStorage.getItem("outside-language") === "en") setLang("en")
        } catch (e) {}
    }, [])
    React.useEffect(() => {
        if (canvas) return
        try {
            document.documentElement.lang = lang === "en" ? "en" : "pt-PT"
        } catch (e) {}
    }, [lang])
    const en = lang === "en"
    const keep = (o: any) => {
        const r: any = {}
        Object.keys(o || {}).forEach((k) => {
            if (typeof o[k] === "string" && o[k].trim()) r[k] = o[k]
        })
        return r
    }
    const c: any = en ? { ...copyEN, ...keep(p.copyEn) } : { ...copyPT, ...keep(p.copy) }
    const switchLang = (v: string) => {
        setLang(v)
        try {
            localStorage.setItem("outside-language", v)
        } catch (e) {}
    }
    const cl = (v: string) => (en ? catLabel.en : catLabel.pt)[v] || v
    const lines = (s: string) =>
        String(s || "")
            .split("\n")
            .map((l, i, a) => (
                <React.Fragment key={i}>
                    {l}
                    {i < a.length - 1 ? <br /> : null}
                </React.Fragment>
            ))
    const title = (x: any) => (en && x.titleEn ? x.titleEn : x.title)

    const [route, setRouteState] = React.useState(p.pageMode === "O Nosso Olhar" ? "olhar" : "")
    React.useEffect(() => {
        if (canvas) return
        const sync = () => setRouteState(window.location.hash.replace(/^#\/?/, ""))
        sync()
        window.addEventListener("hashchange", sync)
        window.addEventListener("popstate", sync)
        return () => {
            window.removeEventListener("hashchange", sync)
            window.removeEventListener("popstate", sync)
        }
    }, [])
    const setRoute = (r: string) => {
        if (!canvas) {
            try {
                window.history.pushState(null, "", r ? "#/" + r : window.location.pathname + window.location.search)
            } catch (e) {}
        }
        setRouteState(r)
    }
    const galleryOpen = p.pageMode === "O Nosso Olhar" || route === "olhar"
    const projSlug = route.indexOf("trabalho/") === 0 ? route.slice(9) : ""

    const [menu, setMenu] = React.useState(false)
    const [reel, setReel] = React.useState(false)
    const [lb, setLb] = React.useState<number | null>(null)
    const [filter, setFilter] = React.useState("all")
    const [showAll, setShowAll] = React.useState(false)
    const [hover, setHover] = React.useState<any>(null)
    const [openBio, setOpenBio] = React.useState(-1)
    const [natural, setNatural] = React.useState<any>({})
    const [clock, setClock] = React.useState("")
    const [year, setYear] = React.useState("2026")
    const [solid, setSolid] = React.useState(false)
    const [playing, setPlaying] = React.useState(false)
    const [mobile, setMobile] = React.useState(false)
    const [form, setForm] = React.useState<any>({ name: "", company: "", email: "", type: "", budget: "", message: "" })
    const scrollKeep = React.useRef(0)

    React.useEffect(() => {
        const f = () => {
            try {
                setClock(new Intl.DateTimeFormat("pt-PT", { timeZone: "Atlantic/Cape_Verde", hour: "2-digit", minute: "2-digit" }).format(new Date()))
            } catch (e) {}
        }
        f()
        setYear(String(new Date().getFullYear()))
        const t = setInterval(f, 30000)
        return () => clearInterval(t)
    }, [])
    React.useEffect(() => {
        const m = () => setMobile(window.innerWidth < 810)
        m()
        window.addEventListener("resize", m)
        return () => window.removeEventListener("resize", m)
    }, [])
    React.useEffect(() => {
        if (canvas) return
        const on = () => {
            const h = heroRef.current
            setSolid(!h || h.getBoundingClientRect().bottom < 80)
        }
        on()
        window.addEventListener("scroll", on, { passive: true })
        window.addEventListener("resize", on)
        return () => {
            window.removeEventListener("scroll", on)
            window.removeEventListener("resize", on)
        }
    }, [galleryOpen])

    const goTo = (id: string) => {
        setMenu(false)
        const run = () => {
            const el: any = rootRef.current && rootRef.current.querySelector("[data-anchor='" + id + "']")
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        if (galleryOpen && p.pageMode !== "O Nosso Olhar") {
            setRoute("")
            setTimeout(run, 80)
        } else run()
    }
    const openGallery = () => {
        setMenu(false)
        if (!canvas) scrollKeep.current = window.scrollY
        setRoute("olhar")
        if (!canvas) window.scrollTo(0, 0)
    }
    const closeGallery = () => {
        if (p.pageMode === "O Nosso Olhar") return
        setRoute("")
        setTimeout(() => window.scrollTo(0, scrollKeep.current), 40)
    }

    const heroSrc = srcOf(p.heroVideo) || p.heroVideoUrl || ""
    const reelSrc = srcOf(p.reelVideo) || p.reelVideoUrl || srcOf(p.heroVideo) || ""
    const reelYt = youtube(p.reel || "")
    React.useEffect(() => {
        const v = vidRef.current
        if (!v || canvas || galleryOpen) return
        let slow = false, reduce = false
        try {
            const cn: any = (navigator as any).connection
            slow = !!(cn && (cn.saveData || /2g|3g/.test(cn.effectiveType || "")))
        } catch (e) {}
        try {
            reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        } catch (e) {}
        if (slow || reduce) {
            v.removeAttribute("autoplay")
            v.pause()
            return
        }
        v.muted = true
        v.defaultMuted = true
        v.setAttribute("muted", "")
        v.setAttribute("playsinline", "")
        v.preload = "auto"
        const tryPlay = () => {
            const pr: any = v.play()
            if (pr && pr.catch) pr.catch(() => {})
        }
        tryPlay()
        const kick = () => {
            if (v.paused) tryPlay()
        }
        window.addEventListener("touchstart", kick, { once: true, passive: true })
        if (typeof IntersectionObserver === "undefined") return () => window.removeEventListener("touchstart", kick)
        const io = new IntersectionObserver((en2) => {
            en2.forEach((e) => {
                if (!e.isIntersecting) v.pause()
                else if (v.paused) tryPlay()
            })
        })
        io.observe(v)
        return () => {
            io.disconnect()
            window.removeEventListener("touchstart", kick)
        }
    }, [heroSrc, galleryOpen])
    React.useEffect(() => {
        let raf = 0
        const loop = () => {
            const v = vidRef.current
            if (v && tcRef.current) tcRef.current.textContent = tc(v.currentTime || 0)
            raf = requestAnimationFrame(loop)
        }
        if (playing) raf = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(raf)
    }, [playing])
    const togglePlay = () => {
        const v = vidRef.current
        if (!v) return
        if (v.paused) {
            const pr: any = v.play()
            if (pr && pr.catch) pr.catch(() => {})
        } else v.pause()
    }

    const projects = React.useMemo(() => {
        const seen: any = {}
        return (p.projects || [])
            .filter((x: any) => x && x.visible !== false && (srcOf(x.video) || x.videoUrl || youtube(x.youtube) || instagram(x.instagram)))
            .map((x: any, i: number) => {
                let s = slugify([x.title, x.client].filter((v: any, k: number, arr: any[]) => v && arr.indexOf(v) === k).join(" ")) || "projeto-" + (i + 1)
                if (seen[s]) s = s + "-" + (i + 1)
                seen[s] = 1
                const yt = youtube(x.youtube)
                const cover = srcOf(x.cover) ? x.cover : yt ? "https://i.ytimg.com/vi/" + yt + "/hqdefault.jpg" : ""
                return { ...x, slug: s, yt, ig: instagram(x.instagram), file: srcOf(x.video) || x.videoUrl || "", coverImg: cover, ytCover: !srcOf(x.cover) && !!yt }
            })
    }, [p.projects])
    const filters = cats.filter((k) => projects.some((x: any) => x.category === k))
    const shown = filter === "all" ? projects : projects.filter((x: any) => x.category === filter)
    const featured = shown.slice(0, 3)
    const moveP = (e: any) => {
        const el = prevRef.current
        if (el) el.style.transform = "translate3d(" + (e.clientX + 28) + "px," + (e.clientY - 120) + "px,0)"
    }
    const projIndex = projSlug ? projects.findIndex((x: any) => x.slug === projSlug) : -1
    const proj = projIndex > -1 ? projects[projIndex] : null
    const list = proj && shown.indexOf(proj) > -1 ? shown : projects
    const pos = proj ? list.indexOf(proj) : -1
    const openProject = (x: any) => setRoute("trabalho/" + x.slug)
    const closeProject = () => setRoute("")
    const goRel = (d: number) => {
        if (!proj || !list.length) return
        openProject(list[(pos + d + list.length) % list.length])
    }

    const photos = React.useMemo(() => {
        const first = (p.lookPhotos || [])
            .map((x: any) => {
                const u = srcOf(x && x.image)
                if (!u) return null
                const d = dims(u) || natural[u] || null
                return { img: x.image, src: u, alt: x.caption || "Outside Films — O Nosso Olhar", width: d ? d.w : 0, height: d ? d.h : 0 }
            })
            .filter(Boolean)
        return first
            .map((im: any, i: number) => {
                const e = (p.lookEdits || []).find((q: any) => q && q.position === i + 1)
                if (!e) return im
                if (e.hidden) return null
                const u = srcOf(e.image)
                const d = u ? dims(u) || natural[u] : null
                return u ? { ...im, img: e.image, src: u, width: d ? d.w : 0, height: d ? d.h : 0, alt: e.caption || im.alt } : { ...im, alt: e.caption || im.alt }
            })
            .filter(Boolean)
    }, [p.lookPhotos, p.lookEdits, natural])
    const onDims = (u: string, w: number, h: number) => setNatural((s: any) => ({ ...s, [u]: { w, h } }))

    const overlayOpen = !!proj || lb !== null || reel || menu
    React.useEffect(() => {
        if (canvas) return
        const b = document.body
        const prev = b.style.overflow
        if (overlayOpen) b.style.overflow = "hidden"
        return () => {
            b.style.overflow = prev
        }
    }, [overlayOpen])
    React.useEffect(() => {
        if (canvas) return
        const k = (e: any) => {
            const n = photos.length
            if (e.key === "Escape") {
                if (lb !== null) setLb(null)
                else if (proj) closeProject()
                else if (reel) setReel(false)
                else if (menu) setMenu(false)
            } else if (lb !== null && n) {
                if (e.key === "ArrowRight") setLb((lb + 1) % n)
                if (e.key === "ArrowLeft") setLb((lb - 1 + n) % n)
            } else if (proj) {
                if (e.key === "ArrowRight") goRel(1)
                if (e.key === "ArrowLeft") goRel(-1)
            }
        }
        window.addEventListener("keydown", k)
        return () => window.removeEventListener("keydown", k)
    }, [lb, proj, reel, menu, photos.length, pos])

    const digits = String(p.whatsapp || "").replace(/\D/g, "")
    const phone = digits.length === 10 && digits.indexOf("238") === 0 ? "+238 " + digits.slice(3, 6) + " " + digits.slice(6, 8) + " " + digits.slice(8) : p.whatsapp
    const types = String(c.formTypes || "").split(",").map((s: string) => s.trim()).filter(Boolean)
    const msg = () =>
        [
            c.formName + ": " + form.name,
            form.company ? c.formCompany + ": " + form.company : "",
            form.email ? c.formEmail + ": " + form.email : "",
            form.type ? c.formType + ": " + form.type : "",
            form.budget ? c.formBudget + ": " + form.budget : "",
            "",
            form.message,
        ]
            .filter((s, i) => s || i === 5)
            .join("\n")
    // WhatsApp: no telemóvel abre a app (wa.me); no computador abre o WhatsApp Web
    // diretamente, sem a página intermédia nem o pedido "abrir aplicação".
    const isMobile = () => typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    const waUrl = (text?: string) =>
        isMobile()
            ? "https://wa.me/" + digits + (text ? "?text=" + encodeURIComponent(text) : "")
            : "https://web.whatsapp.com/send?phone=" + digits + (text ? "&text=" + encodeURIComponent(text) : "")
    const openWA = (e?: any, text?: string) => {
        if (e) e.preventDefault()
        window.open(waUrl(text), "_blank", "noopener")
    }
    const sendWA = () => openWA(undefined, msg())

    // Email: envia diretamente a partir do site (Web3Forms), sem abrir o Mail.
    // A chave do Web3Forms é pública por natureza (só permite enviar para outsidefilmscv@gmail.com).
    const WEB3FORMS_KEY = "3cbc6c52-3899-4387-b331-302f0ba4e289"
    const formRef = React.useRef<HTMLFormElement>(null)
    const [mailState, setMailState] = React.useState<"" | "sending" | "sent" | "error" | "needEmail">("")
    const sendMail = async () => {
        const f = formRef.current
        if (f && !f.reportValidity()) return
        if (!String(form.email || "").trim()) {
            setMailState("needEmail")
            const em = f ? (f.querySelector('input[type="email"]') as HTMLInputElement | null) : null
            if (em) em.focus()
            return
        }
        setMailState("sending")
        try {
            const r = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: (en ? "New project — " : "Novo projeto — ") + (form.company || form.name || "Outside Films"),
                    from_name: "Site Outside Films",
                    replyto: form.email,
                    email: form.email,
                    [c.formName]: form.name,
                    [c.formCompany]: form.company || "—",
                    [c.formType]: form.type || "—",
                    [c.formBudget]: form.budget || "—",
                    [c.formMessage]: form.message,
                }),
            })
            const j: any = await r.json().catch(() => ({}))
            if (r.ok && String(j.success) === "true") {
                setMailState("sent")
                setForm({ name: "", company: "", email: "", type: "", budget: "", message: "" })
            } else setMailState("error")
        } catch {
            setMailState("error")
        }
    }
    const [copied, setCopied] = React.useState(false)
    const copyEmail = (e: any) => {
        e.preventDefault()
        try {
            navigator.clipboard.writeText(p.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2200)
        } catch {
            goTo("contact")
        }
    }
    const field = (k: string) => ({ value: form[k], onChange: (e: any) => setForm({ ...form, [k]: e.target.value }) })

    const logoU = srcOf(p.logo)
    const logoStyle = (u: string) => {
        const d = dims(u)
        const r = d ? d.w / d.h : 3
        let w = Math.sqrt(2700 * r), h = Math.sqrt(2700 / r)
        if (w > 150) {
            h = (h * 150) / w
            w = 150
        }
        if (h > 60) {
            w = (w * 60) / h
            h = 60
        }
        return { width: Math.round(w), height: Math.round(h) }
    }
    const services = p.services && p.services.length ? p.services : servicesDefault
    const team = p.team || []
    const story = en ? p.companyStoryEn || p.companyStory : p.companyStory
    const groupPhoto = srcOf(p.groupPhoto)

    const header = (
        <header className={"of-h" + (galleryOpen ? " is-dark" : solid ? " is-solid" : "")}>
            <button className="of-logo" onClick={() => (galleryOpen ? closeGallery() : goTo("top"))} aria-label="Outside Films">
                {logoU ? <img src={at(logoU, 600)} alt="Outside Films" /> : <span className="of-wordmark">outside films</span>}
            </button>
            <nav className="of-nav" aria-label="Principal">
                <button onClick={() => goTo("work")}>{c.navPortfolio}</button>
                <button onClick={openGallery}>{c.navLook}</button>
                <button onClick={() => goTo("about")}>{c.navAbout}</button>
                <button onClick={() => goTo("contact")}>{c.navContact}</button>
            </nav>
            <div className="of-h-right mono">
                <span className="of-clock">{clock ? "CV " + clock : ""}</span>
                <span className="of-lang">
                    <button className={!en ? "on" : ""} aria-pressed={!en} onClick={() => switchLang("pt")}>PT</button>
                    <span aria-hidden="true">/</span>
                    <button className={en ? "on" : ""} aria-pressed={en} onClick={() => switchLang("en")}>EN</button>
                </span>
                <button className="of-menu-btn" onClick={() => setMenu(true)} aria-haspopup="dialog">{c.menu}</button>
            </div>
        </header>
    )

    const home = (
        <>
            <section className="of-hero" ref={heroRef as any} data-anchor="top">
                <div className="of-hero-media" style={{ transform: "scale(" + (Number(p.heroCrop) || 1) + ")" }}>
                {srcOf(p.heroPoster) ? <Pic img={p.heroPoster} className="of-hero-v" eager alt="" /> : null}
                {heroSrc ? (
                    <video
                        ref={vidRef}
                        className={"of-hero-v of-hero-vid" + (playing ? " is-on" : "")}
                        src={heroSrc}
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        aria-hidden="true"
                    />
                ) : null}
                </div>
                <div className="of-hero-shade" />
                <div className="of-hero-in">
                    <div className="of-hero-meta mono">
                        <span>{c.heroEyebrow}</span>
                        <span className="of-tc">
                            {heroSrc ? (
                                <button onClick={togglePlay} aria-label={playing ? c.pause : c.play}>
                                    {playing ? "❚❚ " + c.pause : "▶ " + c.play}
                                </button>
                            ) : null}
                            <span ref={tcRef}>00:00:00:00</span>
                        </span>
                    </div>
                    <h1 className="of-hero-t">{en ? p.headlineEn || copyEN.headline || "Cinematography with soul." : p.headline}</h1>
                    <div className="of-hero-foot">
                        <p>{lines(c.heroIntro)}</p>
                        <div className="of-actions">
                            <button className="of-link" onClick={() => setReel(true)}>{c.reelButton}</button>
                            <button className="of-link" onClick={() => goTo("work")}>{c.workButton}</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="of-sec of-studio">
                <SH l={c.studioEyebrow} r={clock ? "CABO VERDE — " + clock : "CABO VERDE"} />
                <p className="of-statement">{en ? p.introEn || defaults.introEn : p.intro}</p>
                {(p.stats || []).length ? (
                    <dl className="of-stats">
                        {(p.stats || []).map((st: any, i: number) => (
                            <div key={i}>
                                <dt><CountUp v={String(st.value || "")} /></dt>
                                <dd className="mono">{en ? st.labelEn || st.label : st.label}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
            </section>

            <section className="of-sec of-work" data-anchor="work">
                <SH l={c.portfolioEyebrow} r={pad(projects.length) + " " + c.worksLabel} />
                <div className="of-work-head">
                    <h2 className="of-t2">{lines(c.portfolioTitle)}</h2>
                    <p className="of-lead">{lines(c.portfolioIntro)}</p>
                </div>
                <div className="of-filters mono" role="tablist">
                    <button role="tab" aria-selected={filter === "all"} className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>
                        {c.allLabel}
                        <sup>{projects.length}</sup>
                    </button>
                    {filters.map((k) => (
                        <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
                            {cl(k)}
                            <sup>{projects.filter((x: any) => x.category === k).length}</sup>
                        </button>
                    ))}
                </div>
                <div className="of-feat">
                    {featured.map((x: any, i: number) => (
                        <button key={x.slug} className={"of-fi of-fi-" + i} onClick={() => openProject(x)}>
                            <div className="of-fi-img">
                                <Pic className={x.ytCover ? "is-ytc" : undefined} img={x.coverImg} pos={x.coverPosition} sizes={i === 0 ? "100vw" : "(max-width: 810px) 100vw, 50vw"} alt={title(x)} />
                            </div>
                            <div className="of-fi-cap">
                                <span className="mono">{pad(i + 1)}</span>
                                <span className="of-fi-t">{title(x)}</span>
                                <span className="mono of-fi-k">{cl(x.category)}</span>
                                <span className="of-fi-c">{x.client || ""}</span>
                            </div>
                        </button>
                    ))}
                </div>
                <div className="of-index" onMouseLeave={() => setHover(null)}>
                    <div className="of-ix-head mono">
                        <span>Nº</span>
                        <span>{c.lblTitle}</span>
                        <span>{c.lblClient}</span>
                        <span>{c.lblCategory}</span>
                        <span>{c.lblYear}</span>
                        <span />
                    </div>
                    {(showAll || filter !== "all" ? shown : shown.slice(0, 10)).map((x: any, i: number) => (
                        <button
                            key={x.slug}
                            className="of-ix-row"
                            onClick={() => openProject(x)}
                            onMouseEnter={(e) => {
                                setHover(x)
                                moveP(e)
                            }}
                            onMouseMove={moveP}
                        >
                            <span className="mono of-ix-n">{pad(i + 1)}</span>
                            <span className="of-ix-t">{title(x)}</span>
                            <span className={"of-ix-c" + (x.client ? "" : " is-empty")}>{x.client || "—"}</span>
                            <span className="mono of-ix-k">{cl(x.category)}</span>
                            <span className="mono of-ix-y">{x.year || "—"}</span>
                            <span className="of-ix-a" aria-hidden="true">↗</span>
                            <span className="of-ix-thumb">
                                <Pic className={x.ytCover ? "is-ytc" : undefined} img={x.coverImg} sizes="120px" pos={x.coverPosition} alt="" />
                            </span>
                        </button>
                    ))}
                </div>
                {!showAll && filter === "all" && shown.length > 10 ? (
                    <button className="of-ix-more mono" onClick={() => setShowAll(true)} aria-label={en ? "See all work" : "Ver todos os trabalhos"}>
                        <span className="of-ixm-n">{"+" + pad(shown.length - 10)}</span>
                        <span className="of-ixm-t">{en ? "See all work" : "Ver todos os trabalhos"}</span>
                        <span className="of-ixm-a" aria-hidden="true">↓</span>
                    </button>
                ) : null}
                <div ref={prevRef} className={"of-prev" + (hover ? " on" : "")} aria-hidden="true">
                    {hover ? <Pic className={hover.ytCover ? "is-ytc" : undefined} img={hover.coverImg} sizes="400px" pos={hover.coverPosition} alt="" /> : null}
                </div>
            </section>

            <section className="of-sec of-dark of-look" data-anchor="look">
                <SH l={c.lookEyebrow} r={pad(photos.length) + " " + c.photosLabel} />
                <div className="of-look-head">
                    <h2 className="of-t2">{lines(c.lookTitle)}</h2>
                    <p className="of-lead">{lines(c.lookIntro)}</p>
                </div>
                <div className="of-look-grid">
                    {photos.slice(0, 5).map((im: any, i: number) => (
                        <button key={i} className={"of-lg of-lg-" + i} onClick={() => setLb(i)} aria-label={im.alt}>
                            <Pic img={im.img} alt={im.alt} sizes={i === 0 ? "(max-width: 810px) 100vw, 60vw" : "(max-width: 810px) 50vw, 35vw"} />
                        </button>
                    ))}
                </div>
                <div className="of-look-foot">
                    <span className="mono">{c.lookCaption}</span>
                    <button className="of-link" onClick={openGallery}>{c.galleryButton}</button>
                </div>
            </section>

            {(p.clients || []).length ? (
                <section className="of-sec of-dark of-clients">
                    <SH l={c.clientsEyebrow} r={pad((p.clients || []).length)} />
                    <ul className="of-logos">
                        {(p.clients || []).map((x: any, i: number) => {
                            const u = srcOf(x && x.logo)
                            return (
                                <li key={i} title={x.name || ""}>
                                    {u ? <img className={"tone-" + (x.tone || "white")} src={at(u, 512)} alt={x.name || "Cliente"} style={logoStyle(u)} loading="lazy" decoding="async" /> : <span className="mono">{x.name}</span>}
                                </li>
                            )
                        })}
                    </ul>
                </section>
            ) : null}

            <section className="of-sec of-services" data-anchor="services">
                <SH l={c.servicesEyebrow} r={pad(services.length)} />
                <h2 className="of-t2">{lines(c.servicesTitle)}</h2>
                <div className="of-process mono">
                    <span className="of-process-l">{c.processLabel}</span>
                    <ol>
                        {String(c.processSteps || "").split(",").map((x: string) => x.trim()).filter(Boolean).map((x: string, i: number) => (
                            <li key={i}>
                                <span>{pad(i + 1)}</span> {x}
                            </li>
                        ))}
                    </ol>
                </div>
                <ol className="of-svc">
                    {services.map((s: any, i: number) => (
                        <li key={i}>
                            <span className="mono">{pad(i + 1)}</span>
                            <span className="of-svc-t">{en ? s.titleEn || s.title : s.title}</span>
                            <span className="of-svc-d">
                                {en ? s.textEn || s.text : s.text}
                                {(en ? s.formatsEn || s.formats : s.formats) ? <em className="mono">{en ? s.formatsEn || s.formats : s.formats}</em> : null}
                            </span>
                            <span />
                        </li>
                    ))}
                </ol>
            </section>

            <section className="of-sec of-about" data-anchor="about">
                <SH l={c.aboutEyebrow} r={pad(team.length) + " " + c.peopleLabel} />
                <h2 className="of-t2">{lines(c.aboutTitle)}</h2>
                <div className={groupPhoto ? "of-about-grid" : undefined}>
                {groupPhoto ? (
                    <div className="of-group">
                        <Pic img={p.groupPhoto} alt="Equipa Outside Films" />
                    </div>
                ) : null}
                <div className="of-about-info">
                <div className="of-credits">
                    {team.map((m: any, i: number) => {
                        const role = en ? m.roleEn || (teamEN[m.name] && teamEN[m.name].role) || m.role : m.role
                        const bio = en ? m.bioEn || (teamEN[m.name] && teamEN[m.name].bio) || m.bio : m.bio
                        const open = openBio === i
                        return (
                            <div className={"of-cr" + (open ? " open" : "")} key={i}>
                                <button onClick={() => setOpenBio(open ? -1 : i)} aria-expanded={open}>
                                    <span className="of-cr-role mono">{role}</span>
                                    <span className="of-cr-name">
                                        <span>
                                            {m.name}
                                            {(en ? m.lineEn || m.line : m.line) ? <small>{en ? m.lineEn || m.line : m.line}</small> : null}
                                        </span>
                                        <em aria-hidden="true">{open ? "−" : "+"}</em>
                                    </span>
                                </button>
                                {open ? (
                                    <div className="of-cr-bio">
                                        {srcOf(m.portrait) ? <Pic img={m.portrait} className="of-cr-img" sizes="160px" alt={m.name} /> : <span />}
                                        <p>{bio}</p>
                                    </div>
                                ) : null}
                            </div>
                        )
                    })}
                </div>
                {story ? (
                    <div className="of-story">
                        <span className="mono">{c.storyEyebrow}</span>
                        <p>{lines(story)}</p>
                    </div>
                ) : null}
                </div>
                </div>
            </section>
        </>
    )

    const gallery = (
        <main className="of-gal">
            <div className="of-gal-head">
                {p.pageMode !== "O Nosso Olhar" ? (
                    <button className="of-link mono of-back" onClick={closeGallery}>{c.galleryBack}</button>
                ) : null}
                <SH l={c.lookEyebrow} r={pad(photos.length) + " " + c.photosLabel} />
                <div className="of-look-head">
                    <h1 className="of-t2">{lines(c.lookTitle)}</h1>
                    <p className="of-lead">{lines(c.lookIntro)}</p>
                </div>
            </div>
            <Mosaic photos={photos} open={setLb} onDims={onDims} />
        </main>
    )

    const contact = (
        <section className="of-contact" data-anchor="contact">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        name: "Outside Films",
                        description: "Produtora audiovisual em Cabo Verde: videoclipes, publicidade, documentário, desporto e fotografia.",
                        url: "https://outside-films.cv/",
                        logo: logoU || undefined,
                        email: p.email || undefined,
                        telephone: p.whatsapp || undefined,
                        address: { "@type": "PostalAddress", addressCountry: "CV" },
                        areaServed: "Cabo Verde",
                        founder: { "@type": "Person", name: "Jardel Barbosa" },
                        sameAs: [p.studioInstagram, p.creatorInstagram].filter(Boolean),
                        knowsAbout: ["Videoclipes", "Publicidade", "Documentário", "Desporto", "Fotografia", "Direção criativa", "Pós-produção"],
                    }),
                }}
            />
            <SH l={c.contactEyebrow} r={clock ? "CV " + clock : ""} />
            <h2 className="of-t1">{lines(c.contactTitle)}</h2>
            <div className="of-ct-grid">
                <form
                    ref={formRef}
                    className="of-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        sendWA()
                    }}
                >
                    <span className="mono">{c.formTitle}</span>
                    <div className="of-fr2">
                        <label>
                            <span>{c.formName}</span>
                            <input required autoComplete="name" {...field("name")} />
                        </label>
                        <label>
                            <span>{c.formCompany}</span>
                            <input autoComplete="organization" {...field("company")} />
                        </label>
                    </div>
                    <div className="of-fr2">
                        <label>
                            <span>{c.formEmail}</span>
                            <input type="email" autoComplete="email" {...field("email")} />
                        </label>
                        <label>
                            <span>{c.formType}</span>
                            <select {...field("type")}>
                                <option value="">—</option>
                                {types.map((t: string) => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                    <label>
                        <span>{c.formBudget}</span>
                        <input {...field("budget")} />
                    </label>
                    <label>
                        <span>{c.formMessage}</span>
                        <textarea required rows={4} {...field("message")} />
                    </label>
                    <div className="of-form-actions">
                        <button type="submit" className="of-btn">{c.sendWhatsApp}</button>
                        <button type="button" className="of-link" onClick={sendMail} disabled={mailState === "sending"}>
                            {mailState === "sending" ? c.mailSending : c.sendEmail}
                        </button>
                    </div>
                    <p className="of-form-status mono" role="status" aria-live="polite">
                        {mailState === "sent" ? c.mailSent : null}
                        {mailState === "needEmail" ? c.mailNeedEmail : null}
                        {mailState === "error" ? (
                            <>
                                {c.mailError} <a href={"mailto:" + p.email}>{p.email}</a>
                            </>
                        ) : null}
                    </p>
                </form>
                <div className="of-direct">
                    <span className="mono">{c.directLabel}</span>
                    <a href={"https://wa.me/" + digits} target="_blank" rel="noopener noreferrer" onClick={(e) => openWA(e)}>
                        <Icon kind="whatsapp" />
                        <span>{c.contactWhatsApp}</span>
                        <span className="mono">{phone}</span>
                    </a>
                    <a href={"mailto:" + p.email} onClick={copyEmail}>
                        <Icon kind="email" />
                        <span>{c.contactEmail}</span>
                        <span className="mono">{copied ? c.emailCopied : p.email}</span>
                    </a>
                    <a href={p.studioInstagram} target="_blank" rel="noopener noreferrer">
                        <Icon kind="instagram" />
                        <span>{c.contactStudio}</span>
                        <span className="mono">{handle(p.studioInstagram)}</span>
                    </a>
                    <a href={p.creatorInstagram} target="_blank" rel="noopener noreferrer">
                        <Icon kind="instagram" />
                        <span>{c.contactCreator}</span>
                        <span className="mono">{handle(p.creatorInstagram)}</span>
                    </a>
                </div>
            </div>
        </section>
    )

    const footer = (
        <footer className="of-f">
            {logoU ? <img className="of-f-logo" src={at(logoU, 1024)} alt="Outside Films" loading="lazy" /> : null}
            <div className="of-f-row mono">
                <span>© {year} Outside Films</span>
                <span>{c.footerLine}</span>
                <span className="of-f-links">
                    <a href={p.studioInstagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault()
                            goTo("contact")
                        }}
                    >
                        Email
                    </a>
                    <a href={"https://wa.me/" + digits} target="_blank" rel="noopener noreferrer" onClick={(e) => openWA(e)}>WhatsApp</a>
                </span>
                <button onClick={() => (galleryOpen ? window.scrollTo({ top: 0, behavior: "smooth" }) : goTo("top"))}>{c.backTop}</button>
            </div>
        </footer>
    )

    const slate = proj
        ? [
              [c.lblCategory, cl(proj.category)],
              [c.lblYear, proj.year],
              [c.lblLocation, proj.location],
          ].filter((r: any) => r[1])
        : []
    const frames = proj ? (proj.frames || []).filter((f: any) => srcOf(f)) : []

    return (
        <div ref={rootRef} className={"of" + (canvas ? " of-canvas" : "")} style={props.style}>
            <link rel="stylesheet" href={FONTS} />
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {header}
            {galleryOpen ? gallery : home}
            {contact}
            {footer}

            {proj ? (
                <div className="of-po" role="dialog" aria-modal="true" aria-label={title(proj)}>
                    <div className="of-po-bar mono">
                        <span>
                            Nº {pad(pos + 1)} / {pad(list.length)}
                        </span>
                        <span className="of-po-nav">
                            <button onClick={() => goRel(-1)}>← {c.prev}</button>
                            <button onClick={() => goRel(1)}>{c.next} →</button>
                            <button onClick={closeProject}>{c.close} ✕</button>
                        </span>
                    </div>
                    <div className="of-po-body">
                        <div className={"of-po-media" + (!proj.file && !proj.yt && proj.ig ? " is-ig" : "")} key={proj.slug}>
                            {proj.file ? (
                                <video src={proj.file} controls autoPlay playsInline poster={srcOf(proj.coverImg) ? at(srcOf(proj.coverImg), 1600) : undefined} />
                            ) : proj.yt ? (
                                <iframe
                                    src={"https://www.youtube-nocookie.com/embed/" + proj.yt + "?autoplay=1&rel=0&modestbranding=1&playsinline=1"}
                                    title={title(proj)}
                                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                    allowFullScreen
                                />
                            ) : proj.ig ? (
                                <iframe className="of-po-igf" src={proj.ig + "embed/"} title={title(proj)} loading="lazy" allow="autoplay; encrypted-media; fullscreen" scrolling="no" />
                            ) : (
                                <>
                                    <Pic img={proj.coverImg} pos={proj.coverPosition} alt={title(proj)} />
                                    <a className="of-po-ig" href={proj.ig} target="_blank" rel="noopener noreferrer">
                                        <span className="of-link">{c.watchInstagram}</span>
                                    </a>
                                </>
                            )}
                        </div>
                        <div className="of-po-slate">
                            <h2 className="of-po-t">{title(proj)}</h2>
                            {proj.client ? <p className="of-po-client">{proj.client}</p> : null}
                            <dl className="of-slate">
                                {slate.map((r: any) => (
                                    <div key={r[0]}>
                                        <dt className="mono">{r[0]}</dt>
                                        <dd>{r[1]}</dd>
                                    </div>
                                ))}
                            </dl>
                            {(en ? proj.descriptionEn || proj.description : proj.description) ? (
                                <p className="of-po-desc">{en ? proj.descriptionEn || proj.description : proj.description}</p>
                            ) : null}
                            {proj.credits ? (
                                <div className="of-po-credits">
                                    <span className="mono">{c.lblCredits}</span>
                                    <p>{lines(proj.credits)}</p>
                                </div>
                            ) : null}
                            <div className="of-po-actions">
                                {proj.yt ? (
                                    <a className="of-link" href={"https://www.youtube.com/watch?v=" + proj.yt} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                                ) : null}
                                {proj.ig && !proj.yt ? (
                                    <a className="of-link" href={proj.ig} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                                ) : null}
                                <button
                                    className="of-btn"
                                    onClick={() => {
                                        closeProject()
                                        setTimeout(() => goTo("contact"), 80)
                                    }}
                                >
                                    {c.projectCTA}
                                </button>
                            </div>
                        </div>
                        {frames.length ? (
                            <div className="of-po-frames">
                                {frames.map((f: any, i: number) => (
                                    <Pic key={i} img={f} sizes="(max-width: 810px) 100vw, 33vw" alt={title(proj) + " — frame " + (i + 1)} />
                                ))}
                            </div>
                        ) : null}
                    </div>
                </div>
            ) : null}

            {reel ? (
                <div className="of-po of-reel" role="dialog" aria-modal="true" aria-label="Demo reel">
                    <div className="of-po-bar mono">
                        <span>DEMO REEL — OUTSIDE FILMS</span>
                        <button onClick={() => setReel(false)}>{c.close} ✕</button>
                    </div>
                    <div className="of-reel-in">
                        {reelSrc ? (
                            <video src={reelSrc} controls autoPlay playsInline />
                        ) : reelYt ? (
                            <iframe src={"https://www.youtube-nocookie.com/embed/" + reelYt + "?autoplay=1&rel=0&modestbranding=1"} title="Demo reel" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
                        ) : null}
                    </div>
                </div>
            ) : null}

            {lb !== null && photos[lb] ? (
                <div className="of-lb" role="dialog" aria-modal="true" aria-label={photos[lb].alt} onClick={() => setLb(null)}>
                    <div className="of-lb-top mono">
                        <span>
                            {pad(lb + 1, 3)} / {pad(photos.length, 3)}
                        </span>
                        <button onClick={() => setLb(null)}>{c.close} ✕</button>
                    </div>
                    <img className="of-lb-img" src={at(photos[lb].src, 2560)} srcSet={setOf(photos[lb].img)} sizes="100vw" alt={photos[lb].alt} onClick={(e) => e.stopPropagation()} />
                    <button
                        className="of-lb-nav prev"
                        aria-label={c.prev}
                        onClick={(e) => {
                            e.stopPropagation()
                            setLb((lb - 1 + photos.length) % photos.length)
                        }}
                    >
                        ←
                    </button>
                    <button
                        className="of-lb-nav next"
                        aria-label={c.next}
                        onClick={(e) => {
                            e.stopPropagation()
                            setLb((lb + 1) % photos.length)
                        }}
                    >
                        →
                    </button>
                </div>
            ) : null}

            {menu ? (
                <div className="of-mm" role="dialog" aria-modal="true" aria-label={c.menu}>
                    <div className="of-mm-top">
                        {logoU ? <img src={at(logoU, 600)} alt="Outside Films" /> : <span />}
                        <button className="mono" onClick={() => setMenu(false)}>{c.close} ✕</button>
                    </div>
                    <nav>
                        <button onClick={() => goTo("work")}>{c.navPortfolio}</button>
                        <button onClick={openGallery}>{c.navLook}</button>
                        <button onClick={() => goTo("about")}>{c.navAbout}</button>
                        <button onClick={() => goTo("contact")}>{c.navContact}</button>
                    </nav>
                    <div className="of-mm-foot mono">
                        <span className="of-lang">
                            <button className={!en ? "on" : ""} onClick={() => switchLang("pt")}>PT</button>
                            <span aria-hidden="true">/</span>
                            <button className={en ? "on" : ""} onClick={() => switchLang("en")}>EN</button>
                        </span>
                        <span>{clock ? "CABO VERDE — " + clock : "CABO VERDE"}</span>
                    </div>
                </div>
            ) : null}
        </div>
    )
}

const CSS = [
    ".of{--ink:#0d0d0c;--paper:#f2efe9;--grey:#85827a;--soft:#bdb9b0;--line:rgba(13,13,12,.14);--lined:rgba(242,239,233,.16);--accent:#d8c4a3;--gx:clamp(16px,3.4vw,52px);--sans:'Schibsted Grotesk',ui-sans-serif,system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif;--mono:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;--ease:cubic-bezier(.2,.7,.1,1);position:relative;width:100%;background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:clip}",
    ".of *{box-sizing:border-box}",
    ".of button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit;letter-spacing:inherit}",
    ".of a{color:inherit;text-decoration:none}",
    ".of img{display:block;max-width:100%}",
    ".of ::selection{background:var(--accent);color:var(--ink)}",
    ".of :focus-visible{outline:1px solid currentColor;outline-offset:4px}",
    ".of .mono{font-family:var(--mono);font-size:11px;line-height:1.4;letter-spacing:.08em;text-transform:uppercase;font-weight:400}",
    ".of h1,.of h2,.of p{margin:0}",
    ".of .of-link{display:inline-block;font-size:15px;font-weight:500;padding-bottom:3px;background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-size:100% 1px;background-position:100% 100%;transition:background-size .5s var(--ease)}",
    ".of .of-link:hover{background-size:0% 1px}",
    ".of .of-link.mono{font-size:11px}",
    ".of .of-btn{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:var(--paper);padding:15px 22px;font-size:15px;font-weight:500;transition:background-color .25s,transform .25s var(--ease)}",
    ".of .of-btn:hover{background:#2b2b28}",
    ".of-h{position:fixed;top:0;left:0;right:0;z-index:60;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;padding:20px var(--gx);color:var(--paper);border-bottom:1px solid transparent;transition:background-color .35s,color .35s,border-color .35s}",
    ".of-canvas .of-h{position:absolute}",
    ".of-h.is-solid{background:rgba(242,239,233,.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:var(--ink);border-bottom-color:var(--line)}",
    ".of-h.is-dark{background:rgba(13,13,12,.88);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:var(--paper);border-bottom-color:var(--lined)}",
    ".of-logo{justify-self:start}",
    ".of-logo img{height:22px;width:auto;filter:brightness(0) invert(1);transition:filter .35s}",
    ".of-h.is-solid .of-logo img{filter:brightness(0)}",
    ".of-wordmark{font-weight:700;font-size:20px;letter-spacing:-.03em}",
    ".of-nav{display:flex;gap:32px;font-size:14px;font-weight:500}",
    ".of-nav button{padding-bottom:3px;background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-size:0% 1px;background-position:0 100%;transition:background-size .45s var(--ease)}",
    ".of-nav button:hover{background-size:100% 1px}",
    ".of-h-right{display:flex;justify-content:flex-end;align-items:center;gap:22px}",
    ".of-clock{font-variant-numeric:tabular-nums;opacity:.8}",
    ".of-lang{display:inline-flex;gap:6px;align-items:center}",
    ".of-lang button{opacity:.45;transition:opacity .2s}.of-lang button.on,.of-lang button:hover{opacity:1}",
    ".of-menu-btn{display:none}",
    ".of-hero{position:relative;height:100vh;height:100svh;min-height:560px;background:#000;color:var(--paper);overflow:hidden}",
    ".of-canvas .of-hero{height:860px}",
    ".of .is-ytc{transform:scale(1.34)}",
    ".of-hero-media{position:absolute;inset:0;transform-origin:50% 50%}",
    ".of-hero-v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
    ".of-hero-vid{opacity:0;transition:opacity .8s ease}.of-hero-vid.is-on{opacity:1}",
    ".of-hero-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.42) 0%,rgba(0,0,0,.08) 20%,rgba(0,0,0,.08) 48%,rgba(0,0,0,.66) 100%)}",
    ".of-hero-shade:after{content:'';position:absolute;inset:0;opacity:.06;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".of-hero-in{position:absolute;left:0;right:0;bottom:0;padding:0 var(--gx) clamp(14px,1.8vw,24px)}",
    ".of-hero-meta{display:flex;justify-content:space-between;gap:16px;padding-bottom:10px;margin-bottom:clamp(12px,1.4vw,18px);border-bottom:1px solid rgba(242,239,233,.3)}",
    ".of-tc{display:flex;gap:20px;align-items:center;font-variant-numeric:tabular-nums}",
    ".of-hero-t{font-size:clamp(27px,3.2vw,53px);line-height:.98;letter-spacing:-.035em;font-weight:600;max-width:13ch}",
    ".of-hero-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-top:clamp(8px,.8vw,12px)}",
    ".of-hero-foot p{margin:0;font-size:12px;line-height:1.45;opacity:.86;max-width:38ch}",
    ".of-actions{display:flex;gap:30px;flex-wrap:wrap}",
    ".of-sec{position:relative;padding:clamp(76px,9vw,144px) var(--gx)}",
    ".of-dark{background:var(--ink);color:var(--paper)}",
    ".of-sh{display:flex;align-items:center;gap:16px;margin-bottom:clamp(28px,4vw,60px)}",
    ".of-sh i{flex:1;height:1px;background:var(--line)}",
    ".of-dark .of-sh i,.of-gal .of-sh i{background:var(--lined)}",
    ".of-contact .of-sh i{background:rgba(242,239,233,.2)}",
    ".of-t1{font-size:clamp(27px,3.5vw,59px);line-height:.98;letter-spacing:-.035em;font-weight:600}",
    ".of-t2{font-size:clamp(21px,2.4vw,38px);line-height:1.02;letter-spacing:-.03em;font-weight:600}",
    ".of-lead{font-size:clamp(16px,1.25vw,19px);line-height:1.45;color:var(--grey);max-width:42ch}",
    ".of-dark .of-lead,.of-gal .of-lead{color:var(--soft)}",
    ".of-studio{--gap:clamp(36px,4.4vw,64px);padding-bottom:var(--gap)}",
    ".of .of-studio .of-sh{margin-bottom:var(--gap)}",
    ".of .of-studio .of-stats{margin-top:var(--gap)}",
    ".of .of-studio+.of-work{padding-top:var(--gap)}",
    ".of-stats{margin:clamp(48px,6vw,88px) 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line)}",
    ".of-stats div{padding:18px 16px 0 0}",
    ".of-f .of-f-logo{display:block;width:40%!important;max-width:40%!important;height:auto;margin-left:auto;margin-right:auto}",
    ".of-stats dt{font-size:clamp(24px,2.4vw,36px);font-weight:500;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}",
    ".of-stats dd{margin:10px 0 0;color:var(--grey)}",
    ".of-process{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px 28px;margin-top:clamp(24px,3vw,40px);color:var(--grey)}",
    ".of-process ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px}",
    ".of-process li{color:var(--ink)}",
    ".of-process li span{color:var(--grey);margin-right:4px}",
    ".of-process li:not(:last-child):after{content:'→';margin-left:22px;color:var(--grey)}",
    ".of-process-l{padding-right:6px}",
    ".of-svc-d em{display:block;font-style:normal;margin-top:8px;color:var(--ink);opacity:.7;letter-spacing:.04em}",
    ".of-cr-name small{display:block;margin-top:6px;font-size:14px;font-weight:400;letter-spacing:0;color:var(--grey);line-height:1.4}",
    ".of-statement{display:block;margin:0 0 0 auto;max-width:62%;font-size:clamp(21px,2vw,30px);line-height:1.3;letter-spacing:-.015em;font-weight:400;text-wrap:pretty}",
    "@media (max-width:809px){.of-statement{max-width:none}}",
    ".of-work-head{display:grid;gap:18px;margin-bottom:clamp(30px,3.6vw,52px)}",
    ".of-filters{display:flex;flex-wrap:wrap;gap:6px 28px;margin-bottom:clamp(24px,3vw,40px);padding-bottom:14px;border-bottom:1px solid var(--line)}",
    ".of-filters button{opacity:.42;padding:4px 0;transition:opacity .25s;white-space:nowrap}",
    ".of-filters button:hover,.of-filters button.on{opacity:1}",
    ".of-filters button.on{text-decoration:underline;text-underline-offset:7px;text-decoration-thickness:1px}",
    ".of-filters sup{font-size:9px;margin-left:3px}",
    ".of-feat{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,3vw,48px) clamp(12px,1.6vw,24px);margin-bottom:clamp(60px,7vw,110px)}",
    ".of-fi{display:block;width:100%}",
    ".of-fi-0{grid-column:1/-1}",
    ".of-fi-img{position:relative;overflow:hidden;background:#1b1b19;aspect-ratio:16/10}",
    ".of-fi-0 .of-fi-img{aspect-ratio:2.39/1}",
    ".of-fi-img img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}",
    ".of-fi:hover .of-fi-img img{transform:scale(1.025)}",
    ".of-fi-cap{display:grid;grid-template-columns:44px 1fr auto;gap:2px 12px;align-items:baseline;padding-top:14px}",
    ".of-fi-t{font-size:clamp(18px,1.7vw,24px);font-weight:500;letter-spacing:-.015em;line-height:1.2}",
    ".of-fi-k{color:var(--grey)}",
    ".of-fi-c{grid-column:2;color:var(--grey);font-size:15px}",
    ".of-index{border-top:1px solid var(--line)}",
    ".of-ix-head,.of-ix-row{display:grid;grid-template-columns:56px minmax(0,1.7fr) minmax(0,1fr) 150px 64px 20px;gap:16px;align-items:baseline}",
    ".of-ix-head{padding:12px 0;color:var(--grey);border-bottom:1px solid var(--line)}",
    ".of-ix-row{width:100%;padding:18px 0;border-bottom:1px solid var(--line);transition:color .3s}",
    ".of-ix-t{font-size:clamp(17px,1.5vw,23px);font-weight:500;letter-spacing:-.02em;line-height:1.15;transition:transform .5s var(--ease)}",
    ".of-ix-c{color:var(--grey);font-size:15px}",
    ".of-ix-k,.of-ix-y{color:var(--grey)}",
    ".of-ix-a{opacity:0;justify-self:end;transition:opacity .3s}",
    ".of-ix-thumb{display:none}",
    "@media (hover:hover){.of-index:hover .of-ix-row{color:rgba(13,13,12,.34)}.of-index:hover .of-ix-row .of-ix-c,.of-index:hover .of-ix-row .of-ix-k,.of-index:hover .of-ix-row .of-ix-y{color:inherit}.of-index .of-ix-row:hover{color:var(--ink)}.of-ix-row:hover .of-ix-t{transform:translateX(10px)}.of-ix-row:hover .of-ix-a{opacity:1}}",
    ".of-prev{position:fixed;left:0;top:0;width:400px;aspect-ratio:16/10;z-index:40;pointer-events:none;opacity:0;overflow:hidden;background:#1b1b19;transition:opacity .25s}",
    ".of-prev.on{opacity:1}",
    ".of-prev img{width:100%;height:100%;object-fit:cover}",
    ".of-canvas .of-prev{display:none}",
    "@media (hover:none){.of-prev{display:none}}",
    ".of-look-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:clamp(32px,4vw,60px)}",
    ".of-look-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(8px,1vw,14px)}",
    ".of-lg{position:relative;display:block;width:100%;height:100%;overflow:hidden;background:#1b1b19}",
    ".of-lg img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}",
    ".of-lg:hover img{transform:scale(1.03)}",
    ".of-lg-0{grid-column:span 7;aspect-ratio:16/10}",
    ".of-lg-1{grid-column:span 5}",
    ".of-lg-2,.of-lg-3,.of-lg-4{grid-column:span 4;aspect-ratio:4/5}",
    ".of-look-foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:28px;color:var(--soft)}",
    ".of-look-foot .of-link{color:var(--paper)}",
    ".of-clients{padding-top:0}",
    ".of-logos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));border-top:1px solid var(--lined);border-left:1px solid var(--lined)}",
    ".of-logos li{display:flex;align-items:center;justify-content:center;height:136px;padding:22px;border-right:1px solid var(--lined);border-bottom:1px solid var(--lined)}",
    ".of-logos img{object-fit:contain;opacity:.72;transition:opacity .3s,filter .3s}",
    ".of-logos img.tone-white{filter:brightness(0) invert(1)}",
    ".of-logos img.tone-gray{filter:grayscale(1)}",
    ".of-logos li:hover img{opacity:1}",
    ".of-svc{list-style:none;margin:clamp(40px,5vw,72px) 0 0;padding:0;border-top:1px solid var(--ink)}",
    ".of-svc li{display:grid;grid-template-columns:56px minmax(0,1fr) minmax(0,1.25fr) 150px;gap:16px;align-items:baseline;padding:22px 0;border-bottom:1px solid var(--line)}",
    ".of-svc-t{font-size:clamp(19px,1.7vw,26px);font-weight:500;letter-spacing:-.022em;line-height:1.1}",
    ".of-svc-d{color:var(--grey);max-width:46ch}",
    ".of-svc .of-link{justify-self:end}",
    ".of-about{text-align:center}",
    ".of-about .of-t2{margin:0 auto clamp(48px,6vw,96px);max-width:18ch}",
    ".of-about .of-sh{text-align:left}",
    ".of-group{margin:0 0 clamp(48px,6vw,96px);aspect-ratio:16/9;overflow:hidden;background:#1b1b19}",
    ".of-group img{width:100%;height:100%;object-fit:cover;object-position:50% 24%!important}",
    ".of-about-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,5vw,88px);align-items:start;text-align:left}",
    ".of-about-grid .of-group{aspect-ratio:4/5;margin:0;position:sticky;top:96px}",
    ".of-about-grid .of-group img{object-position:50% 50%!important}",
    ".of-about-grid .of-credits{max-width:none;margin:0}",
    ".of-about-grid .of-cr>button,.of-about-grid .of-cr-bio{grid-template-columns:minmax(0,.85fr) minmax(0,1.4fr);gap:24px}",
    ".of-about-grid .of-story{max-width:none;margin:clamp(40px,5vw,72px) 0 0;grid-template-columns:minmax(0,.85fr) minmax(0,1.4fr);gap:24px}",
    ".of-about-grid .of-story p{font-size:17px}",
    "@media (max-width:809px){.of-group{aspect-ratio:4/5}.of-group img{object-position:50% 50%!important}.of-about-grid{grid-template-columns:1fr}.of-about-grid .of-group{position:relative;top:auto}.of-about-grid .of-cr>button,.of-about-grid .of-cr-bio,.of-about-grid .of-story{grid-template-columns:1fr;gap:6px}}",
    ".of-credits{max-width:900px;margin:0 auto;text-align:left}",
    ".of-cr{border-bottom:1px solid var(--line)}",
    ".of-cr:first-child{border-top:1px solid var(--line)}",
    ".of-cr>button{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:baseline;width:100%;padding:22px 0}",
    ".of-cr-role{text-align:right;color:var(--grey)}",
    ".of-cr-name{display:flex;justify-content:space-between;gap:12px;font-size:clamp(20px,2vw,30px);font-weight:500;letter-spacing:-.025em;line-height:1.1}",
    ".of-cr-name em{font-style:normal;font-weight:400;color:var(--grey);font-size:.7em}",
    ".of-cr-bio{display:grid;grid-template-columns:1fr 1fr;gap:32px;padding:0 0 26px}",
    ".of-cr-bio p{grid-column:2;color:var(--grey);max-width:42ch}",
    ".of-cr-img{justify-self:end;width:132px;aspect-ratio:3/4;object-fit:cover}",
    ".of-story{max-width:900px;margin:clamp(56px,7vw,100px) auto 0;display:grid;grid-template-columns:1fr 1fr;gap:32px;text-align:left}",
    ".of-story .mono{text-align:right;color:var(--grey);padding-top:6px}",
    ".of-story p{font-size:18px;max-width:46ch}",
    ".of-contact{background:var(--ink);color:var(--paper);padding:clamp(76px,9vw,144px) var(--gx)}",
    ".of-ct-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(44px,6vw,104px);margin-top:clamp(52px,6vw,96px)}",
    ".of-form{display:grid;gap:20px}",
    ".of-form label{display:grid;gap:6px}",
    ".of-form label>span{font-family:var(--mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase}",
    ".of-form input,.of-form select,.of-form textarea{font:inherit;font-size:17px;color:var(--ink);background:transparent;border:0;border-bottom:1px solid rgba(13,13,12,.42);border-radius:0;padding:8px 0;outline:none;width:100%;-webkit-appearance:none;appearance:none}",
    ".of-form textarea{min-height:104px;resize:vertical}",
    ".of-contact .of-form input,.of-contact .of-form select,.of-contact .of-form textarea{color:var(--paper);border-bottom-color:rgba(242,239,233,.3)}",
    ".of-contact .of-form input:focus,.of-contact .of-form select:focus,.of-contact .of-form textarea:focus{border-bottom-color:var(--paper)}",
    ".of-contact .of-form option{color:#0d0d0c}",
    ".of-contact .of-form label>span,.of-contact .of-direct>.mono{color:var(--soft)}",
    ".of .of-contact .of-btn{background:var(--paper);color:var(--ink)}",
    ".of .of-contact .of-btn:hover{background:var(--accent)}",
    ".of-contact .of-direct a{border-top-color:var(--lined)}",
    ".of-contact .of-direct a:last-child{border-bottom-color:var(--lined)}",
    ".of-contact+.of-f,.of-contact~.of-f{border-top:1px solid var(--lined)}",
    ".of .of-ix-more{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;width:100%;padding:22px 0 0;margin-top:0;border:0;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);cursor:pointer;transition:background-color .3s var(--ease)}",
    ".of-ixm-n{justify-self:start;color:var(--grey)}",
    ".of-ixm-t{justify-self:center;padding-bottom:3px;background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-size:0% 1px;background-position:0 100%;transition:background-size .5s var(--ease)}",
    ".of-ixm-a{justify-self:end;display:inline-block;transition:transform .4s var(--ease)}",
    ".of .of-ix-more:hover .of-ixm-t{background-size:100% 1px}",
    ".of .of-ix-more:hover .of-ixm-a{transform:translateY(4px)}",
    ".of-form input:focus,.of-form select:focus,.of-form textarea:focus{border-bottom-color:var(--ink)}",
    ".of-fr2{display:grid;grid-template-columns:1fr 1fr;gap:20px 26px}",
    ".of-form-actions{display:flex;flex-wrap:wrap;gap:20px 30px;align-items:center;margin-top:10px}",
    ".of-form-status{min-height:1.4em;margin:4px 0 0;font-size:12px;letter-spacing:.08em;opacity:.8}",
    ".of-form-status a{text-decoration:underline}",
    ".of .of-link[disabled]{opacity:.5;cursor:default}",
    ".of-direct{display:grid;align-content:start}",
    ".of-direct>.mono{padding-bottom:14px}",
    ".of-direct a{display:grid;grid-template-columns:20px 1fr auto;gap:14px;align-items:center;padding:17px 0;border-top:1px solid rgba(13,13,12,.28);font-size:17px;font-weight:500;transition:padding .35s var(--ease)}",
    ".of-direct a:last-child{border-bottom:1px solid rgba(13,13,12,.28)}",
    ".of-direct a:hover{padding-left:8px}",
    ".of-direct svg{width:18px;height:18px}",
    ".of-direct a .mono{text-transform:none;letter-spacing:.02em;opacity:.7}",
    ".of-f{background:var(--ink);color:var(--paper);padding:clamp(60px,7vw,110px) var(--gx) 28px}",
    ".of-f-logo{width:100%;height:auto;filter:brightness(0) invert(1);margin-bottom:clamp(34px,4vw,60px)}",
    ".of-f-row{display:flex;justify-content:space-between;align-items:center;gap:14px 28px;flex-wrap:wrap;padding-top:18px;border-top:1px solid var(--lined);color:var(--soft)}",
    ".of-f-links{display:flex;gap:22px}",
    ".of-f-row a:hover,.of-f-row button:hover{color:var(--paper)}",
    ".of-po{position:fixed;inset:0;z-index:100;background:var(--ink);color:var(--paper);overflow-y:auto;overscroll-behavior:contain}",
    ".of-po-bar{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px var(--gx);background:rgba(13,13,12,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--lined)}",
    ".of-po-nav{display:flex;gap:26px}",
    ".of-po-body{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:clamp(24px,3vw,52px);padding:clamp(20px,3vw,40px) var(--gx) 72px}",
    ".of-po-media{position:relative;aspect-ratio:16/9;background:#000;align-self:start;overflow:hidden}",
    ".of-po-media iframe,.of-po-media video,.of-po-media img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}",
    ".of-po-media video{object-fit:contain}",
    ".of-po-media.is-ig{aspect-ratio:auto;background:transparent;display:flex;justify-content:center;overflow:visible}",
    ".of-po-media.is-ig .of-po-igf{position:relative;inset:auto;width:100%;max-width:470px;height:min(84vh,800px);background:#fff;border-radius:6px}",
    ".of-po-ig{position:absolute;inset:0;display:flex;align-items:flex-end;padding:22px;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.66) 100%)}",
    ".of-po-t{font-size:clamp(18px,1.8vw,28px);line-height:1;letter-spacing:-.035em;font-weight:600}",
    ".of-po-client{margin-top:10px;font-size:18px;color:var(--soft)}",
    ".of-slate{margin:28px 0 0;padding:0;border-top:1px solid var(--lined)}",
    ".of-slate div{display:grid;grid-template-columns:120px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--lined);align-items:baseline}",
    ".of-slate dt{color:var(--grey)}.of-slate dd{margin:0}",
    ".of-po-desc{margin-top:24px;color:var(--soft)}",
    ".of-po-credits{margin-top:24px;display:grid;gap:8px;color:var(--soft)}",
    ".of-po-actions{display:flex;flex-wrap:wrap;gap:18px 28px;align-items:center;margin-top:34px}",
    ".of .of-po .of-btn{background:var(--paper);color:var(--ink)}",
    ".of .of-po .of-btn:hover{background:var(--accent)}",
    ".of-po-frames{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",
    ".of-po-frames img{width:100%;aspect-ratio:16/9;object-fit:cover}",
    ".of-reel-in{padding:clamp(16px,3vw,40px) var(--gx)}",
    ".of-reel-in video,.of-reel-in iframe{display:block;width:100%;aspect-ratio:16/9;max-height:calc(100vh - 140px);background:#000;border:0}",
    ".of-lb{position:fixed;inset:0;z-index:110;background:rgba(8,8,7,.97);color:var(--paper);display:flex;align-items:center;justify-content:center}",
    ".of-lb-top{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;padding:18px var(--gx);font-variant-numeric:tabular-nums}",
    ".of-lb-img{max-width:calc(100vw - 2*var(--gx) - 120px);max-height:calc(100vh - 140px);width:auto;height:auto;object-fit:contain}",
    ".of .of-lb-nav{position:absolute;top:50%;transform:translateY(-50%);font-size:22px;padding:22px;opacity:.75}",
    ".of .of-lb-nav:hover{opacity:1}",
    ".of-lb-nav.prev{left:calc(var(--gx) - 18px)}.of-lb-nav.next{right:calc(var(--gx) - 18px)}",
    ".of-mm{position:fixed;inset:0;z-index:120;background:var(--ink);color:var(--paper);display:flex;flex-direction:column;padding:16px var(--gx) 28px}",
    ".of-mm-top{display:flex;justify-content:space-between;align-items:center;min-height:40px}",
    ".of-mm-top img{height:20px;width:auto;filter:brightness(0) invert(1)}",
    ".of-mm nav{display:grid;margin-top:auto}",
    ".of-mm nav button{font-size:34px;font-weight:600;letter-spacing:-.04em;line-height:1.1;padding:12px 0;border-bottom:1px solid var(--lined)}",
    ".of-mm-foot{display:flex;justify-content:space-between;align-items:center;margin-top:28px;color:var(--soft)}",
    ".of-gal{background:var(--ink);color:var(--paper);min-height:100vh;padding:calc(78px + clamp(28px,4vw,60px)) var(--gx) clamp(76px,9vw,144px)}",
    ".of-back{margin-bottom:clamp(32px,4vw,60px)}",
    ".of-mosaic{display:grid;gap:6px}",
    ".of-row{display:flex;gap:6px}",
    ".of-row button{position:relative;flex:none;display:block;overflow:hidden;background:#1b1b19;height:100%}",
    ".of-row img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}",
    ".of-row button:hover img{transform:scale(1.02)}",
    "@media (max-width:1000px){.of-po-body{grid-template-columns:1fr}.of-po-frames{grid-template-columns:1fr 1fr}.of-ix-head,.of-ix-row{grid-template-columns:44px minmax(0,1.6fr) minmax(0,1fr) 120px 20px}.of-ix-y,.of-ix-head span:nth-child(5){display:none}}",
    "@media (max-width:809px){.of-stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px}.of-stats div{padding-bottom:18px}.of-process li:not(:last-child):after{display:none}.of-nav,.of-clock{display:none}.of-menu-btn{display:inline}.of-h{grid-template-columns:1fr auto;padding:16px var(--gx)}.of-hero-foot{flex-direction:column;align-items:flex-start}.of-hero-meta{flex-direction:column;gap:6px}.of-feat{grid-template-columns:1fr}.of-fi-0 .of-fi-img{aspect-ratio:16/10}.of-filters{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-left:calc(var(--gx)*-1);margin-right:calc(var(--gx)*-1);padding-left:var(--gx);padding-right:var(--gx)}.of-filters::-webkit-scrollbar{display:none}.of-ix-head{display:none}.of-ix-row{grid-template-columns:28px minmax(0,1fr) 92px;gap:2px 12px;padding:14px 0;align-items:center}.of-ix-n{grid-row:1/3;align-self:start;padding-top:5px}.of-ix-t{grid-column:2;font-size:18px}.of-ix-c{grid-column:2;font-size:13px}.of-ix-k,.of-ix-y,.of-ix-a{display:none}.of-ix-thumb{display:block;grid-column:3;grid-row:1/3;align-self:center;width:92px;height:58px;overflow:hidden;background:#ddd}.of-ix-c.is-empty{display:none}.of-ix-thumb img{width:100%;height:100%;object-fit:cover}.of-lg-0{grid-column:1/-1}.of-lg-1,.of-lg-2{grid-column:span 6;aspect-ratio:4/5}.of-lg-3,.of-lg-4{display:none}.of-logos{grid-template-columns:repeat(2,minmax(0,1fr))}.of-logos li{height:104px;padding:16px}.of-svc li{grid-template-columns:32px minmax(0,1fr);gap:6px 12px}.of-svc-d{grid-column:2}.of-svc .of-link{grid-column:2;justify-self:start;margin-top:6px}.of-cr>button,.of-cr-bio,.of-story{grid-template-columns:1fr;gap:6px}.of-cr-role,.of-story .mono{text-align:left}.of-cr-bio p{grid-column:1}.of-cr-img{justify-self:start;margin-bottom:12px}.of-ct-grid,.of-fr2{grid-template-columns:1fr}.of-direct a{grid-template-columns:20px 1fr}.of-direct a .mono{grid-column:2}.of-po-nav{gap:16px}.of-po-nav button:not(:last-child){display:none}.of-lb-img{max-width:100vw;max-height:calc(100vh - 170px)}.of .of-lb-nav{top:auto;bottom:24px;transform:none}.of-f-row{flex-direction:column;align-items:flex-start}}",
    "@media (max-width:809px){.of-hero{height:auto;min-height:0;padding-top:58px}.of-hero-media{position:relative;inset:auto;aspect-ratio:16/9;transform:none!important}.of-hero-shade{display:none}.of-hero-in{position:relative;padding:22px var(--gx) 30px}.of-hero-meta{display:none}.of-hero-t{font-size:22px;max-width:none}.of-hero-foot{flex-direction:column;align-items:flex-start;gap:16px;margin-top:8px}.of-hero-foot p{font-size:12px;opacity:.7}.of .of-hero .of-actions .of-link{font-family:var(--mono);font-size:11px;font-weight:400;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.of-actions{display:flex;gap:22px}.of-sec{padding:56px var(--gx)}.of-sh{margin-bottom:22px;font-size:10px}.of .of-t1{font-size:28px}.of .of-t2{font-size:24px}.of-lead{font-size:14px}.of-statement{font-size:18px;line-height:1.4}.of-stats{margin-top:28px}.of-stats dt{font-size:22px}.of-stats dd{font-size:9px;letter-spacing:.06em}.of-filters,.of-feat,.of-ix-head{display:none!important}.of-index{display:grid!important;grid-template-columns:1fr 1fr;gap:24px 12px;border-top:0!important;margin-top:24px}.of .of-ix-row{display:flex!important;flex-direction:column;align-items:stretch;gap:4px;padding:0!important;border:0!important;text-align:left}.of .of-ix-thumb{order:-1;display:block!important;width:100%!important;height:auto!important;aspect-ratio:4/5;margin-bottom:8px;background:#ddd}.of .of-ix-n{display:none}.of .of-ix-t{font-size:15px;line-height:1.25}.of .of-ix-c{font-size:12px}.of .of-ix-more{margin-top:26px;padding-top:18px;border-top:1px solid var(--line)!important}.of-look-head .of-lead{display:none}.of-logos{grid-template-columns:repeat(3,minmax(0,1fr))!important}.of-logos li{height:74px!important;padding:12px!important}.of-process,.of-svc-d{display:none!important}.of-svc{margin-top:22px}.of-svc li{grid-template-columns:30px minmax(0,1fr)!important;padding:14px 0}.of-svc-t{font-size:17px}.of-about .of-t2{margin-bottom:28px}.of-about-grid{gap:24px}.of-cr>button{padding:14px 0}.of-cr-name{font-size:19px}.of-story p{font-size:15px}.of-contact{padding:56px var(--gx)}.of-form{display:none!important}.of-ct-grid{margin-top:26px}.of-direct a{font-size:16px;padding:15px 0}.of-f{padding:48px var(--gx) 24px}.of .of-f .of-f-logo{width:56%!important;max-width:56%!important}.of-f-row{font-size:10px;gap:10px}}",
].join("\n")

function CountUp({ v }: { v: string }) {
    const m = v.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/)
    const target = m ? parseFloat(m[2].replace(",", ".")) : 0
    const static0 = RenderTarget.current() !== RenderTarget.preview
    const [n, setN] = React.useState(target)
    const ref = React.useRef<HTMLSpanElement>(null)
    React.useEffect(() => {
        if (!m || static0) return
        const el = ref.current
        if (!el || typeof IntersectionObserver === "undefined") { setN(target); return }
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return }
        setN(0)
        let raf = 0
        const io = new IntersectionObserver((es) => {
            if (!es[0].isIntersecting) return
            io.disconnect()
            const t0 = performance.now(), d = 1800
            const step = (t: number) => {
                const k = Math.min(1, (t - t0) / d)
                setN(target * (1 - Math.pow(1 - k, 3)))
                if (k < 1) raf = requestAnimationFrame(step)
            }
            raf = requestAnimationFrame(step)
        }, { threshold: 0.4 })
        io.observe(el)
        return () => { io.disconnect(); cancelAnimationFrame(raf) }
    }, [v])
    if (!m) return <span>{v}</span>
    const dec = (m[2].split(/[.,]/)[1] || "").length
    return <span ref={ref}>{m[1]}{n.toFixed(dec)}{m[3]}</span>
}
