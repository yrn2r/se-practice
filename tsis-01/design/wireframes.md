# Wireframes (low fidelity, as implemented)

These wireframes document the **existing** layout at `3b62a29`. They are not a redesign proposal. Each one is derived from the Tailwind grid classes in the named component; the `md` breakpoint is 768 px. Text is shown in English; RU and KZ use the same layout.

## W1 — Portfolio home, desktop (≥ 768 px)

Sources: `PortfolioHome.tsx`, `Nav.tsx`, `Hero.tsx`, `Work.tsx`, `About.tsx`, `Services.tsx`, `Contact.tsx`, `Footer.tsx`

```
┌──────────────────────────────────────────────────────────────────────────┐
│ YERNUR                    Work  Services  About  Contact   [KZ|RU|EN]    │ fixed header, h-20
├──────────────────────────────────────────────────────────────────────────┤
│  #top  (min-h 92vh)                                                      │
│  ┌───────────── col-span-7 ─────────────┐ ┌──── col-span-5 ────┐        │
│  │ DESIGN.                              │ │   ◯  animated SVG  │        │
│  │ DEVELOP.                             │ │  ─┼─ (follows      │        │
│  │ CREATE.                       (h1)   │ │   ◯   pointer)     │        │
│  │ [View my work]  (Let's talk)         │ └────────────────────┘        │
│  └──────────────────────────────────────┘                               │
├──────────────────────────────────────────────────────────────────────────┤
│  #work   Selected work (h2) + intro                                      │
│  ┌──── image col-span-7 ────┐  01 — Niche fragrance house               │
│  │  AURA cover (link)       │  AURA (h3, link)                          │
│  └──────────────────────────┘  description · [tags]  Open case study →  │
│  02 — Specialty coffee brand   ┌──── SVG col-span-7 ──┐  (row reversed)  │
│  NOIR COFFEE · description     │  NOIR visual         │                  │
│  "Concept project — not a real client engagement."                       │
│  ┌──── SVG col-span-7 ──────┐  03 — AI startup · VERTEX · concept note  │
├──────────────────────────────────────────────────────────────────────────┤
│  #about   col-span-4: kicker + heading │ col-span-7: 3 paragraphs        │
├──────────────────────────────────────────────────────────────────────────┤
│  #services  heading                                                      │
│  01 │ Web Design (h3)             │ description                          │
│  02 │ Web Development             │ description                          │
│  03 │ Interactive & Motion        │ description                          │
│  04 │ AI-assisted Development     │ description                          │
├──────────────────────────────────────────────────────────────────────────┤
│  #contact  col-span-6: heading, text, [Telegram]                         │
│            col-span-5: Email ………… y.ak6ergen@gmail.com                   │
│                        Telegram …… @bolvtbekuly                          │
│                        GitHub …… github.com/yrn2r                       │
├──────────────────────────────────────────────────────────────────────────┤
│ © 2026 Yernur. All rights reserved.                         Back to top  │
└──────────────────────────────────────────────────────────────────────────┘
```

## W2 — Portfolio home, mobile (< 768 px)

```
┌────────────────────────────┐
│ YERNUR               [ ☰ ] │  menu open ↓
├────────────────────────────┤  ┌────────────────────────────┐
│ DESIGN.                    │  │ Work                       │
│ DEVELOP.                   │  │ Services                   │
│ CREATE.                    │  │ About                      │
│ [View my work]             │  │ Contact                    │
│ (Let's talk)               │  │ [KZ|RU|EN]                 │
│      ◯ SVG (w-64)          │  └────────────────────────────┘
├────────────────────────────┤
│ Selected work              │  each project stacks:
│ ┌────────────────────────┐ │  image → meta → title →
│ │ AURA cover             │ │  description → tags → link
│ └────────────────────────┘ │
│ 01 — … AURA …              │
├────────────────────────────┤
│ About / Services / Contact │  single column
├────────────────────────────┤
│ © … / Back to top          │  stacked (flex-col)
└────────────────────────────┘
```

## W3 — AURA home `/projects/aura`

Sources: `AuraLayout.tsx`, `AuraNavbar.tsx`, `AuraHome.tsx` and its section components

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ← Portfolio              AURA        Collection  Scent Finder  Story     │ sticky, h-16
│                                      Account  [bag n]                    │
├──────────────────────────────────────────────────────────────────────────┤
│  HERO (92vh) media/placeholder · AURA — 01 · VERDE (h1) · Discover VERDE │
├──────────────────────────────────────────────────────────────────────────┤
│  Intro line                                                              │
├──────────────────────────────────────────────────────────────────────────┤
│  #collection  "Seven atmospheres, one house."                            │
│  All | For Him | For Her | Unisex      (tabs)                            │
│  ┌──── card ────┐  ┌──── card ────┐     2 columns on md, 1 on mobile    │
│  │ carousel ‹ › │  │ carousel ‹ › │     4 progress tabs per card         │
│  │ ▬ ▬ ▬ ▬      │  │ ▬ ▬ ▬ ▬      │                                      │
│  └──────────────┘  └──────────────┘                                      │
│  VERDE   Unisex    NOIR   For Him       (h3 + Discover link)             │
├──────────────────────────────────────────────────────────────────────────┤
│  #scent-finder  Q1 mood [Fresh][Warm]… → Q2 atmosphere → result + link   │
├──────────────────────────────────────────────────────────────────────────┤
│  #story · Reviews ("In their words") · Newsletter [email][Subscribe]     │
├──────────────────────────────────────────────────────────────────────────┤
│ AURA · links · ← Back to portfolio                                       │
│ "AURA is a fictional concept brand created for portfolio purposes."      │
└──────────────────────────────────────────────────────────────────────────┘
```

## W4 — Product page `/projects/aura/fragrance/:slug`

Source: `FragrancePage.tsx`

```
┌──────────────────────────────────────────────────────────────────────────┐
│  HERO (64vh): AURA — 01 · VERDE (h1)                                     │
├──────────────────────────────────────────────────────────────────────────┤
│ ┌── col-span-5 (sticky) ──┐ ┌──────────── col-span-7 ──────────────────┐ │
│ │                         │ │ Fresh · Green · Aquatic          Unisex  │ │
│ │   bottle image /        │ │ €125                                     │ │
│ │   placeholder           │ │ concept text                             │ │
│ │                         │ │ Size  (30ml)(50ml)(100ml)                │ │
│ │                         │ │ [ − 1 + ]  [ Add to Cart ]               │ │
│ └─────────────────────────┘ │ "feeling" quote                          │ │
│                             │ Fragrance Pyramid · Performance bars     │ │
│                             │ Season | Occasion                        │ │
│                             │ Reviews + [Write a review] / sign-in     │ │
│                             └──────────────────────────────────────────┘ │
│  You may also like: 2 cards                                              │
└──────────────────────────────────────────────────────────────────────────┘
```

## W5 — Cart `/projects/aura/cart`

Source: `CartPage.tsx`

```
┌──────────────────────────────────────────────────────────┐
│ Your Cart (h1)                                           │
│ VERDE (link)  50ml          [ − 2 + ]   €250   ✕         │
│ NOIR  (link)  100ml         [ − 1 + ]   €175   ✕         │
│ Subtotal                                    €425         │
│ [ Proceed to Checkout ]                                  │
└──────────────────────────────────────────────────────────┘
Empty state: "Your cart is empty."  Browse the collection →
```

## W6 — Checkout and confirmation `/projects/aura/checkout`

Source: `CheckoutPage.tsx`

```
┌──────────────────────────────────────────────────────────────────────┐
│ Checkout (h1)  "Demonstration flow — no real payment is processed."  │
│ ┌──────── form col-span-7 ────────┐ ┌──── aside col-span-5 ───────┐ │
│ │ CUSTOMER INFORMATION            │ │ ORDER SUMMARY               │ │
│ │ Full name ____________          │ │ VERDE · 50ml × 2     €250   │ │
│ │ Email ________________          │ │ NOIR · 100ml × 1     €175   │ │
│ │ SHIPPING INFORMATION            │ │ Total                €425   │ │
│ │ Address ______________          │ └─────────────────────────────┘ │
│ │ City ______ Postal code ____    │                                 │
│ │ Country ______________          │                                 │
│ │ PAYMENT  [placeholder box]      │                                 │
│ │ [ Place order ]                 │                                 │
│ └─────────────────────────────────┘                                 │
└──────────────────────────────────────────────────────────────────────┘
After submit (same URL):
┌──────────────────────────────────────┐
│ ORDER CONFIRMED                      │
│ Thank you.                           │
│ Order AURA-######                    │
│ "This is a demonstration checkout…"  │
│ Continue browsing →                  │
└──────────────────────────────────────┘
```

## W7 — Account dialog (opened from "Account" or "Write a review")

Source: `AuthModal.tsx`

```
┌──────────── dialog ───────────────┐
│ AURA                           ✕  │
│ Welcome back. / Join the house.   │
│ (Name)  ________   ← sign-up only │
│ Email   ________                  │
│ Password ________                 │
│ [ Sign in | Create account ]      │
│ New here? Create an account       │
└───────────────────────────────────┘
If Supabase is not configured: a notice replaces the form.
```
