# byGossipToad — CLAUDE.md

## What This Project Is

**byGossipToad** is a full-stack retail website for selling artisanal cookies. The brand is based in New York City and sells three cookie flavors: Banana Nutella, Triple Chocolate, and Strawberry Mochi. The visual identity is bold and playful — hot pink as the primary color, green as the secondary, cream/beige backgrounds, and rounded bubbly typography.

**GitHub:** https://github.com/elisgroves/bygossiptoad
**Local dev:** `http://localhost:3000`

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS with custom brand tokens |
| Fonts | Fredoka (display/headings) + Nunito (body) via `next/font/google` |
| Cart state | Zustand v5 with `persist` middleware (localStorage) |
| Payments | Stripe Checkout (hosted page) |
| Product data | Static TypeScript file — no CMS |
| Images | Local JPEGs in `public/images/`, served with `next/image` |

---

## Running the Project

```bash
# Install dependencies (Node.js required — install via `brew install node` if missing)
npm install

# Start dev server
npm run dev        # → http://localhost:3000

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build (run before every push to catch errors early)
npm run build
```

Node.js is installed via Homebrew at `/opt/homebrew/bin/node`. If `node` isn't found in PATH, use the full path: `/opt/homebrew/bin/npm run dev`.

---

## Environment Variables

**Never commit `.env.local`** — it's gitignored. Copy `.env.example` to get started:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|---|---|
| `STRIPE_SECRET_KEY` | Server-side Stripe key — starts with `sk_test_` or `sk_live_` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client-safe Stripe key — starts with `pk_test_` or `pk_live_` |
| `NEXT_PUBLIC_BASE_URL` | Full URL of the site (e.g. `http://localhost:3000` or production URL) |

Stripe keys live in the [Stripe dashboard → Developers → API keys](https://dashboard.stripe.com/test/apikeys).

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root layout: fonts, Header, Footer, CartProvider, CartDrawer
│   ├── page.tsx                    # Homepage (/)
│   ├── globals.css
│   ├── products/
│   │   ├── page.tsx                # /products — all cookies grid
│   │   └── [slug]/page.tsx         # /products/[slug] — individual product detail
│   ├── cart/page.tsx               # /cart — full-page cart view
│   ├── success/
│   │   ├── page.tsx                # /success — post-Stripe confirmation
│   │   └── SuccessClearCart.tsx    # Client component: clears cart on mount
│   └── api/checkout/route.ts       # POST /api/checkout — creates Stripe Checkout session
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx              # Sticky nav with cart badge
│   │   ├── Footer.tsx              # Links, social, green accent bar
│   │   ├── CartDrawer.tsx          # Slide-out cart panel (right side, z-50)
│   │   └── CartProvider.tsx        # Rehydrates Zustand localStorage on mount
│   ├── home/
│   │   ├── HeroSection.tsx         # Cream bg, cookie collage, scrolling green banner
│   │   ├── ProductGrid.tsx         # "Fan Favorites" 3-up grid
│   │   ├── BrandStory.tsx          # Two-col: packaging image + brand narrative
│   │   └── InstagramStrip.tsx      # Horizontal scrollable lifestyle image row
│   ├── products/
│   │   ├── ProductCard.tsx         # Used in grids — 'use client' (needs cart store)
│   │   └── ProductDetail.tsx       # Full detail view — 'use client'
│   ├── cart/
│   │   ├── CartItem.tsx            # Line item with qty stepper and remove button
│   │   └── CartSummary.tsx         # Subtotal + Stripe checkout button
│   └── ui/
│       ├── Button.tsx              # Variants: primary, secondary, outline, ghost
│       ├── Badge.tsx               # Variants: pink, green, yellow, brown
│       └── QuantitySelector.tsx    # +/− stepper
│
├── data/products.ts                # Static product catalog — edit here to add/change cookies
├── types/index.ts                  # Product, CartItem, CartStore interfaces
├── store/cartStore.ts              # Zustand cart store (persisted to localStorage)
└── lib/
    ├── stripe.ts                   # Singleton Stripe server client
    └── utils.ts                    # cn() class helper, formatPrice() (cents → $)
```

---

## Brand & Design System

### Colors (defined in `tailwind.config.ts`)
| Token | Hex | Used for |
|---|---|---|
| `brand-pink` | `#FF1493` | Primary — CTAs, logo text, prices, accents |
| `brand-pink-light` | `#FF69B4` | Hover states on pink elements |
| `brand-green` | `#7FBA00` | Secondary — section labels, footer accents, "Limited" badges |
| `brand-cream` | `#FFF8F0` | Page background |
| `brand-cream-dark` | `#F5ECD7` | Alternate section backgrounds |
| `brand-brown` | `#3D1C02` | Primary text, dark backgrounds |

### Fonts
- **Fredoka** (`font-display`) — headings, logo, prices, badges. Rounded and bubbly.
- **Nunito** (`font-body`) — all body copy, nav, buttons. Soft and readable.

### Custom Tailwind utilities
- `rounded-cookie` — `1.5rem` border radius used on all cards and images
- `shadow-cookie` — pink-tinted drop shadow used on product cards
- `animate-marquee` — scrolling text animation used in the hero green banner

---

## Products

Defined statically in `src/data/products.ts`. To add or change a cookie, edit that file.

| Slug | Name | Price | Image |
|---|---|---|---|
| `banana-nutella` | Banana Nutella | $6.00 | `/images/banana-nutella.jpg` |
| `triple-chocolate` | Triple Chocolate | $6.00 | `/images/triple-chocolate.jpg` |
| `strawberry-mochi` | Strawberry Mochi | $6.00 | `/images/strawberry-mochi.jpg` |

All prices are stored in **cents** (`600` = `$6.00`) to match Stripe's `unit_amount` format. Use `formatPrice()` from `src/lib/utils.ts` for display.

---

## Cart Architecture

- State lives in `src/store/cartStore.ts` (Zustand + `persist` middleware)
- Persisted to `localStorage` under key `gossiptoad-cart`
- Only `items` is persisted — `isOpen` resets on refresh
- `CartProvider` calls `useCartStore.persist.rehydrate()` in a `useEffect` to safely hydrate on the client without SSR mismatch
- **Never use `useCartStore` in a Server Component** — only in Client Components (`'use client'`)

---

## Stripe Checkout Flow

```
Add to cart → open CartDrawer → click Checkout
  → POST /api/checkout with { items }
  → Server creates Stripe Checkout Session
  → Client redirects to Stripe hosted page
  → User pays → Stripe redirects to /success?session_id=...
  → SuccessClearCart clears the cart on mount
```

**Test card:** `4242 4242 4242 4242` · any future expiry · any CVC · any ZIP

Verify test payments at: https://dashboard.stripe.com/test/payments

---

## Images

All images live in `public/images/`. Source files are from the `@bygossiptoad` Instagram account.

| Filename | Content |
|---|---|
| `banana-nutella.jpg` | Chunky cookies with dark/white chips and Nutella swirls |
| `triple-chocolate.jpg` | Dark fudgy cookies with crackly tops and sea salt |
| `strawberry-mochi.jpg` | Green matcha cookies with freeze-dried strawberry pieces |
| `logo-card.jpg` | Hot pink "GOSSIP TOAD" logo card |
| `toad-mascot.jpg` | Illustrated green toad holding a cookie (event poster) |
| `packaging-boxes.jpg` | Stacked white branded delivery boxes |
| `lifestyle-bag-*.jpg` | Lifestyle shots with pink branded bags |
| `lifestyle-*.jpg` | Community event and street marketing photos |

---

## GitHub Practices

- **Branch:** always branch off `main` for new features — `git checkout -b feature/your-feature`
- **PRs:** open a pull request rather than pushing directly to `main` for anything beyond small fixes
- **Commits:** write descriptive commit messages in the imperative ("Add product filtering" not "Added filtering")
- **Never commit:**
  - `.env.local` (gitignored — contains Stripe secret keys)
  - `node_modules/` (gitignored)
- **Before pushing:** run `npm run build` to confirm no TypeScript or lint errors
- **Secrets:** rotate Stripe keys immediately if accidentally committed; switch from `sk_test_` to `sk_live_` keys in production env vars only (never in the repo)
- **Deploy:** the repo is ready to deploy on Vercel — connect the GitHub repo, add the three env vars in the Vercel dashboard, and it will build automatically on every push to `main`
