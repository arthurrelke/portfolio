# Portfólio — Arthur Assis Esteves Silva

Site pessoal: arquitetura e urbanismo + dados espaciais (GIS, sensoriamento remoto, geospatial ML).
Produção: https://portfolio-seven-umber-ldnh0lh5ob.vercel.app/

## Quem

Graduando em Arquitetura e Urbanismo na UFMT (conclusão prevista: jun/2027), pesquisador de GIS no
ÉPURA/UFMT desde fev/2023. Segmentação semântica de imagens aéreas, PostGIS/QGIS/Python,
acessibilidade urbana (ÍndAc, 8º CIAP).

Contato: arthur.relke@gmail.com · [LinkedIn](https://www.linkedin.com/in/arthur-relke/) ·
[GitHub](https://github.com/arthurrelke) ·
[Lattes](https://busca-cv-lattes.cnpq.br/curriculo/1186382481825546)

## Stack

React 18 + TypeScript + Vite, Tailwind CSS 4, shadcn/ui (componentes selecionados),
framer-motion, GSAP. Deploy automático na Vercel a partir da branch `main`.

## Desenvolvimento

```bash
npm ci
npm run dev     # ambiente local
npm run build   # build de produção (dist/)
npm run lint
```

## Estrutura

- `src/pages/` — Home, ProjectDetail, Resume (`/curriculo`)
- `src/data/` — `profile.ts` (perfil/experiência) e `projects.ts` (projetos)
- `src/components/` — componentes próprios + `ui/` (shadcn selecionado)
- `public/` — imagens (AVIF com fallback), vídeo de intro, sitemap/robots

## Conteúdo

Os fatos exibidos (métricas de segmentação, números do ÍndAc, períodos) são mantidos em
`src/data/` e devem refletir apenas resultados verificados.
