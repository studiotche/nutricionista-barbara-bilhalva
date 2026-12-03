# Nutricionista Bárbara Bilhalva — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Bárbara Bilhalva** (CRN2 19196-D), nutricionista em Canoas/RS (emagrecimento, nutrição clínica e esportiva), com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans dos sites da Dra. Rejane Gobetti e da Patrícia de Souza), com a paleta da identidade visual dela no Instagram: ameixa `#4A0C2D` / `#5A1036` com dourado `#B4784B` / `#E5B07A` sobre fundo claro.

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Barbara Bilhalva"): endereço, telefone, acessibilidade, formas de pagamento, nota 5,0 (10 avaliações) e os depoimentos.
- Cartão de visita publicado no perfil do Google: nome completo, CRN2 19196-D e a clínica (AK Concept).
- Post "Atendimento Nutricional" publicado no perfil do Google: lista de serviços e o retrato usado no fundo do topo (hero).
- Fotos do perfil no Google: recepção da AK Concept (clínica) e mesa de atendimento.
- Capa de um reel do Instagram: foto da seção "Sobre".
- Instagram [@nutri.barbarabilhalva](https://www.instagram.com/nutri.barbarabilhalva/): identidade visual e bio ("Emagrecimento com método e estratégia · Consultas online & presenciais").

## Imagens que mudam por cliente

São sempre quatro, em `public/assets/images/`:

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-barbara-bilhalva.webp` · `hero-mobile-barbara-bilhalva.webp` | 1920×1000 · 800×850 |
| Sobre a profissional | `sobre-barbara-bilhalva.webp` | 460×600 |
| Clínica | `consultorio-barbara-bilhalva.webp` | 580×380 |
| Atendimento | `atendimento-barbara-bilhalva.webp` | 580×380 |

## Pendências antes da publicação definitiva

- Fotos profissionais da Bárbara: as fotos dela que existem online são pequenas (o hero vem de um retrato recortado de um post e o "Sobre" da capa de um reel), e a foto de atendimento é a mesa vazia. Pedir a ela um retrato em boa resolução, uma foto de formatura e uma foto atendendo.
- Confirmar com a profissional: e-mail de contato (campo `email`, hoje vazio) e dias e horários (o Google mostra "aberto 24 horas").

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
