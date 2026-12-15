# Outside Films — site (versão para Vercel)

Este é o site da Outside Films, exportado do Framer como um projeto React normal (Vite).
O aspeto e o funcionamento são os mesmos do site no Framer: computador, telemóvel, PT/EN,
portefólio, O Nosso Olhar, equipa, clientes e contactos.

## Onde mudar o conteúdo

Todo o conteúdo está num só ficheiro: `src/content.json`
- `projects` — portefólio (título, cliente, categoria, ano, link YouTube/Instagram, capa, créditos)
- `lookPhotos` — fotografias de "O Nosso Olhar"
- `clients` — logótipos dos parceiros
- `team`, `companyStory` — equipa e "A nossa história"
- `heroVideo`, `heroPoster` — loop e imagem do início
- `reelVideo` — vídeo do botão "Ver demo reel" (ou `reel` com um link do YouTube)
- `email`, `whatsapp`, `studioInstagram`, `creatorInstagram` — contactos

Os textos fixos (títulos das secções, botões) estão em `src/Site.tsx`, em `copyPT` e `copyEN`.
O design (cores, tamanhos, versão de telemóvel) está no mesmo ficheiro, na lista `CSS`.

## Publicar na Vercel (pelo GitHub — recomendado)

1. Cria um repositório novo no GitHub (por exemplo `outside-films-site`) e carrega esta pasta.
2. Em vercel.com → **Add New… → Project** → importa o repositório.
3. A Vercel reconhece o Vite sozinha (Build: `npm run build`, Output: `dist`). Carrega em **Deploy**.
4. Em **Settings → Domains**, liga o vosso domínio.

Cada alteração enviada para o GitHub volta a publicar o site automaticamente.

## Publicar sem GitHub (Vercel CLI)

```
npm install
npm run build
npx vercel --prod
```

## Testar no computador

```
npm install
npm run dev
```

## Imagens e vídeos

As imagens e os vídeos continuam alojados no servidor de ficheiros do Framer
(framerusercontent.com). Funciona, mas se um dia apagarem o projeto do Framer esses
ficheiros podem deixar de estar disponíveis. O ideal é, mais tarde, passá-los para um
alojamento vosso (por exemplo Cloudflare R2 ou a pasta `public/` deste projeto) e trocar
os links em `src/content.json`.
