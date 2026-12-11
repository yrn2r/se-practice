# Sitemap

This sitemap describes the **existing implementation** at `3b62a29`. Its sources are `src/App.tsx`, `src/projects/aura/AuraApp.tsx`, and the section ids in `src/components/*` and `src/projects/aura/components/*`. The diagram source is [`sitemap.mmd`](sitemap.mmd).

```mermaid
flowchart TD
  ROOT["/ — Portfolio home<br/>(EN · RU · KZ)"]
  ROOT --> TOP["#top — Hero"]
  ROOT --> WORK["#work — Selected work"]
  ROOT --> SERV["#services — Services"]
  ROOT --> ABOUT["#about — About"]
  ROOT --> CONTACT["#contact — Contact<br/>(email · Telegram · GitHub)"]

  WORK -->|"AURA (built)"| AURA["/projects/aura — AURA home"]
  WORK -.->|"concept, no page"| NOIR["NOIR COFFEE"]
  WORK -.->|"concept, no page"| VERTEX["VERTEX"]

  AURA --> COL["#collection — Collection + filter"]
  AURA --> SF["#scent-finder — Scent Finder"]
  AURA --> STORY["#story — Story"]
  AURA --> REV["Reviews · Newsletter"]

  COL --> PROD["/projects/aura/fragrance/:slug<br/>verde · noir · eclat · sable · luna · ember · mist"]
  SF --> PROD
  PROD --> CART["/projects/aura/cart"]
  CART --> CHK["/projects/aura/checkout"]
  CHK --> CONF["Order confirmation<br/>(same URL, state change)"]
  CHK -.->|"empty cart → redirect"| CART

  AURA -.-> AUTH["Account dialog<br/>(sign-up / login, Supabase)"]
  PROD -.-> AUTH
  PROD -.->|"unknown slug"| NF1["Not-found message"]
  AURA -.->|"/projects/aura/*"| NF2["AURA 404"]
  AURA -->|"← Portfolio"| ROOT
```

## Route table

| URL | Component | Notes |
|---|---|---|
| `/` | `pages/PortfolioHome.tsx` | Sections `#top`, `#work`, `#services`, `#about`, `#contact` |
| `/projects/aura` | `projects/aura/pages/AuraHome.tsx` | Sections `#collection`, `#scent-finder`, `#story` |
| `/projects/aura/fragrance/:slug` | `projects/aura/pages/FragrancePage.tsx` | 7 valid slugs; any other slug shows a not-found message |
| `/projects/aura/cart` | `projects/aura/pages/CartPage.tsx` | — |
| `/projects/aura/checkout` | `projects/aura/pages/CheckoutPage.tsx` | Redirects to the cart when empty; shows the confirmation after an order |
| `/projects/aura/*` | `projects/aura/pages/AuraNotFound.tsx` | — |
| any other path | *(no route)* | Renders an empty page. Known limitation; see `report.md` §3.5. |
