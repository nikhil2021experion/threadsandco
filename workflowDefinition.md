# THREADS. & Co — Complete Application Workflow Definition

> Full walkthrough of this project: what it is, how every file is organized, how the app loads
> in the browser from scratch, how each user journey flows, and every React / Next.js /
> TypeScript / CSS concept used — with links to the exact code. Written as learning notes:
> read it once top to bottom, then keep it as a map to jump back into.

## Table of contents

1. [What this app is](#1-what-this-app-is)
2. [Tech stack & tools](#2-tech-stack--tools)
3. [Project structure](#3-project-structure)
4. [How the app loads from scratch](#4-how-the-app-loads-from-scratch)
5. [Route map & navigation](#5-route-map--navigation)
6. [The application flow (user journeys)](#6-the-application-flow-user-journeys)
7. [React concepts you used](#7-react-concepts-you-used)
8. [Next.js concepts you used](#8-nextjs-concepts-you-used)
9. [Styling system](#9-styling-system)
10. [Data layer & persistence](#10-data-layer--persistence)
11. [TypeScript patterns](#11-typescript-patterns)
12. [Accessibility patterns](#12-accessibility-patterns)
13. [Scaffolded-but-unfinished files & your next challenges](#13-scaffolded-but-unfinished-files--your-next-challenges)
14. [Concept checklist](#14-concept-checklist)
15. [Glossary](#15-glossary)

---

## 1. What this app is

**THREADS. & Co** is a clothing storefront front-end, built as a hands-on React/Next.js learning project.

What a visitor can do today:

- **Browse the home page** — hero banner, three product collections (Oversized, Regular Fit, Unisex), and a "New Arrivals" editorial grid.
- **Open a product page** — every one of the 18 mock products has its own page at `/products/<id>` with color swatches, size selection, add-to-cart and wishlist buttons.
- **Use a cart** — add items by size, change quantity, remove items, see subtotal/total; the cart survives page reloads (localStorage).
- **Use a wishlist** — toggle the heart on any product; the wishlist survives reloads (localStorage).
- **"Log in"** — a modal with hardcoded demo credentials; success stores a flag and redirects to `/profile`.
- **View a profile page** — a tabbed account area (overview, personal info, addresses, orders, settings).

What it deliberately does **not** have (yet): a backend, database, real authentication, payments, or API routes.
All product data is hardcoded mock data, and login is a UI demo.

---

## 2. Tech stack & tools

| Tool | Version | What it does | Where you see it |
| --- | --- | --- | --- |
| **Next.js** | 16.4.6 | The React framework: URL routing, server/client rendering, bundling, fonts, images. This version uses the **App Router** and **Turbopack is the default bundler** (confirmed in the bundled docs: *"`next dev`: Starts the development server using Turbopack (default bundler)"*). | [app/](app/), [next.config.ts](next.config.ts) |
| **React** | 19.3.0 | The UI library: components, hooks (`useState`, `useEffect`, `useContext`), Context API. | Every `.tsx` file |
| **react-dom** | 19.3.0 | Renders React to the browser DOM and hydrates server-rendered HTML. | Used by Next.js under the hood |
| **TypeScript** | ^5 (`strict: true`) | Static types on props, state, data models. | [tsconfig.json](tsconfig.json), every `.ts`/`.tsx` file |
| **Tailwind CSS** | 4.3.3 | Utility-first CSS engine (v4 style — configured in CSS with `@import "tailwindcss"` and `@theme`, not a JS config file). | [app/globals.css](app/globals.css), `className="..."` in JSX |
| **@tailwindcss/turbopack** | 4.3.3 | Turbopack loader that compiles Tailwind CSS. Registered in `turbopack.rules`. | [next.config.ts:10-17](next.config.ts#L10-L17) |
| **lucide-react** | ^1.73.0 | Icon set as React components (`Menu`, `X`, `Heart`, `ShoppingCart`, `UserRound`, `Trash2`, `Eye`, `EyeOff`, `MapPin`, `Package`, `Settings`, `LogOut`, `LayoutDashboard`). | [header.tsx](components/layout/header.tsx), [login-modal.tsx](components/auth/login-modal.tsx), etc. |
| **ESLint** + **eslint-config-next** | ^9 / 16.4.6 | Linting. Flat config using Next's *core-web-vitals* + *typescript* rule sets. | [eslint.config.mjs](eslint.config.mjs) |
| **@types/node, @types/react, @types/react-dom** | — | TypeScript definitions for Node and React APIs. | Dev dependencies |
| **next/font/google** | built into Next | Downloads Google Fonts at build time, self-hosts them, and exposes them as CSS variables. No runtime request to Google, no layout shift. | [app/layout.tsx:3-18](app/layout.tsx#L3-L18) |

**Scripts** ([package.json:5-10](package.json#L5-L10)):

| Command | What happens |
| --- | --- |
| `npm run dev` | Starts the Turbopack dev server on `http://localhost:3000` with fast refresh. |
| `npm run build` | Production build. |
| `npm start` | Serves the production build. |
| `npm run lint` | Runs ESLint. |

> **Minimum Node.js version: 20.9** (per the bundled Next docs).

---

## 3. Project structure

```
threads/
│
├── app/                          ← App Router: every folder = a URL segment
│   ├── layout.tsx                ← ROOT LAYOUT — wraps every page (fonts, metadata, providers)
│   ├── page.tsx                  ← "/" home page
│   ├── globals.css               ← Tailwind import + design tokens + shared CSS
│   ├── favicon.ico
│   ├── cart/page.tsx             ← "/cart"       (thin route file → feature component)
│   ├── wishlist/page.tsx         ← "/wishlist"   (thin route file → feature component)
│   ├── profile/page.tsx          ← "/profile"    (thin route file → feature component)
│   └── products/[id]/
│       ├── page.tsx              ← "/products/1", "/products/2", … dynamic route
│       └── page.css
│
├── components/                   ← app-wide shared UI
│   ├── auth/
│   │   ├── login-modal.tsx       ← login form modal (Client Component)
│   │   ├── login-modal.css
│   │   └── auth-provider.tsx     ← EMPTY (planned auth context, not wired up)
│   └── layout/
│       ├── site-shell.tsx        ← Header + page content + Footer + login modal
│       ├── header.tsx / header.css   ← sticky nav, badges, mobile menu
│       └── footer.tsx / footer.css
│
├── features/                     ← feature-based organization (co-located by domain)
│   ├── home/
│   │   ├── components/
│   │   │   ├── hero-section.tsx
│   │   │   ├── category-section.tsx
│   │   │   ├── new-arrivals.tsx / new-arrivals.css
│   │   │   ├── product-row.tsx / product-row.css     ← product card grid + Product type
│   │   │   └── product-details-client.tsx / .css     ← product detail UI (Client)
│   │   └── data/product.ts       ← hardcoded catalog: 18 products in 3 arrays
│   ├── cart/
│   │   ├── components/
│   │   │   ├── cart-page.tsx / cart-page.css         ← full cart UI
│   │   │   ├── cart-items.tsx                        ← EMPTY (planned split-out)
│   │   │   └── cart-summary.tsx                      ← EMPTY (planned split-out)
│   │   ├── context/cart-context.tsx                  ← CartProvider + useCart
│   │   └── types/cart-types.ts                       ← CartItem, CartContextType
│   ├── wishlist/
│   │   ├── components/wishlist-page.tsx / .css
│   │   ├── context/wishlist-context.tsx              ← WishlistProvider + useWishlist
│   │   └── types/wishlist-types.ts
│   └── profile/
│       └── components/
│           ├── profile-layout.tsx / .css             ← tab state + section rendering
│           └── profile-sidebar.tsx / .css
│
├── public/images/                ← static files served at the URL root
│   ├── banners/hero-main-banner.png
│   └── products/*.png            ← product photos
│
├── next.config.ts                ← Turbopack + Cache Components config
├── tsconfig.json                 ← strict TS + "@/*" path alias
├── eslint.config.mjs
├── package.json
├── AGENTS.md                     ← note about this Next.js version (auto-added by `next dev`)
└── README.md
```

**The three-layer idea:**

| Layer | Folder | Job |
| --- | --- | --- |
| **Routes** | `app/` | Map URLs to pages. Kept deliberately thin — most route files are 3–6 lines that render a feature component. |
| **Shared UI** | `components/` | Things used across many routes: header, footer, shell, login modal. |
| **Features** | `features/<domain>/` | Each domain (home, cart, wishlist, profile) owns its components, context, types and data, all co-located. |

---

## 4. How the app loads from scratch

### 4.1 The big picture

```
 ┌──────────┐                 ┌──────────────────────────────────┐
 │ Browser  │                 │  Next.js dev server (Turbopack)  │
 └────┬─────┘                 └────────────────┬─────────────────┘
      │   GET /                                │
      │ ──────────────────────────────────────▶│
      │                                        │ 1. Match URL "/" → app/page.tsx
      │                                        │ 2. Render app/layout.tsx FIRST
      │                                        │    (fonts, metadata, providers)
      │                                        │ 3. Server Components → RSC Payload
      │                                        │ 4. RSC Payload + Client Components
      │                                        │    → prerendered HTML
      │  HTML (visible instantly, not yet      │
      │  interactive)                          │
      │ ◀──────────────────────────────────────│
      │  JS chunks for Client Components       │
      │ ◀──────────────────────────────────────│
      │                                        │
      │ 5. React HYDRATES: reuses the HTML,
      │    attaches event handlers
      │ 6. useEffect runs → reads localStorage
      │    → cart & wishlist state restored
      ▼
```

### 4.2 Step by step

**Step 0 — Install** (`npm install`): reads [package.json](package.json) + `package-lock.json`, downloads Next, React, Tailwind, lucide-react, and dev tooling into `node_modules/`.

**Step 1 — Start the dev server** (`npm run dev` → `next dev`): Turbopack starts on port 3000 and compiles route files on demand. Turbopack is the default bundler in this Next.js version.

**Step 2 — The browser requests `/`**: The App Router matches the URL to a **route segment**: the folder `app/` → the file `app/page.tsx` is the page for `/`.

**Step 3 — The root layout runs first**: Next renders [app/layout.tsx](app/layout.tsx), which wraps *every* route:

- **Fonts** ([layout.tsx:9-18](app/layout.tsx#L9-L18)): `next/font/google` downloads *Cormorant Garamond* and *Manrope* at build time, self-hosts them, and exposes them as CSS variables `--font-cormorant` / `--font-manrope`. The `<html>` element receives those variable classes ([layout.tsx:32](app/layout.tsx#L32)), and [globals.css](app/globals.css#L19-L21) maps them to `--font-heading` / `--font-body`.
- **Metadata** ([layout.tsx:20-24](app/layout.tsx#L20-L24)): the exported `metadata` object becomes the `<title>` and `<meta name="description">` in `<head>`.
- **Providers** ([layout.tsx:34-38](app/layout.tsx#L34-L38)): the whole app is wrapped in context providers (see the tree below).

**Step 4 — The component tree is composed**:

```
<html lang="en" class="font-vars">
└── <body class="min-h-screen flex flex-col antialiased">
    └── <CartProvider>                 ← "use client" — owns cart state
        └── <WishlistProvider>         ← "use client" — owns wishlist state
            └── <SiteShell>            ← "use client" — header + content + footer
                ├── <Header />                        uses useCart + useWishlist
                ├── {children}         ← THE MATCHED PAGE (here: app/page.tsx)
                ├── <Footer />
                └── {isLoginOpen && <LoginModal />}
```

The layout itself is a **Server Component**, but it can freely render Client Components (`CartProvider`, `WishlistProvider`, `SiteShell`). `SiteShell` receives the page as the `children` prop — that is how every route gets the same header/footer without repeating them.

**Step 5 — Server renders, client takes over**: Next renders Server Components into a serialized **RSC Payload** and prerenders the tree into **HTML**. The browser paints that HTML immediately (fast first paint) but the page is not interactive yet. Then the JavaScript for Client Components loads and React **hydrates**: it reuses the existing HTML and attaches event handlers.

**Step 6 — Effects run**: On first mount, the two persistence effects in the context providers run ([cart-context.tsx:26-42](features/cart/context/cart-context.tsx#L26-L42), [wishlist-context.tsx:32-48](features/wishlist/context/wishlist-context.tsx#L32-L48)). They read `localStorage` and restore any saved cart/wishlist, which makes the header badges appear.

**Step 7 — Home page renders**: [app/page.tsx](app/page.tsx) is a Client Component that composes `<HeroSection />`, a centered tagline block, `<CategorySection />` (three `<ProductRow />`s) and `<NewArrivalsSection />`.

### 4.3 What changes on later navigations

When you click an internal `<Link>` (e.g. a product image), there is **no full page reload**. The browser fetches only the target route's RSC Payload, React reconciles the tree, and only the changed parts of the DOM update. The root layout, header, footer, and your cart state stay mounted. Next also **prefetches** linked routes in the background — with partial prefetching enabled in [next.config.ts](next.config.ts), the router prefetches each route's static shell by default.

### 4.4 Why the page looks interactive before effects finish

The HTML already contains the full UI (cards, badges, header) because both Server *and* Client Components are prerendered on the server. Only *stateful/eventful* behavior needs the browser. The one temporary difference: saved cart/wishlist counts appear a moment after hydration, when the `useEffect` reads localStorage. That is why the contexts use an `isInitialized` flag — see [§7.7](#77-useeffect--the-localstorage-persistence-pattern).

---

## 5. Route map & navigation

| URL | Route file | Kind | What renders |
| --- | --- | --- | --- |
| `/` | [app/page.tsx](app/page.tsx) | Client Component (`"use client"`) | Hero, tagline, categories, new arrivals |
| `/products/[id]` | [app/products/[id]/page.tsx](app/products/[id]/page.tsx) | **Server Component** + async data + `<Suspense>` | `<ProductDetailsClient>` with product + related products |
| `/cart` | [app/cart/page.tsx](app/cart/page.tsx) → [cart-page.tsx](features/cart/components/cart-page.tsx) | Thin Server wrapper → Client feature | Full cart UI |
| `/wishlist` | [app/wishlist/page.tsx](app/wishlist/page.tsx) → [wishlist-page.tsx](features/wishlist/components/wishlist-page.tsx) | Thin Server wrapper → Client feature | Wishlist grid |
| `/profile` | [app/profile/page.tsx](app/profile/page.tsx) → [profile-layout.tsx](features/profile/components/profile-layout.tsx) | Thin Server wrapper → Client feature | Tabbed account page |

**Three ways navigation happens in this app:**

1. **`<Link>`** — declarative navigation that keeps the app client-side (no reload) and prefetches. Used for the logo, nav links, product cards, wishlist/cart buttons, back links. Examples: [header.tsx:49-60](components/layout/header.tsx#L49-L60), [product-row.tsx:75-84](features/home/components/product-row.tsx#L75-L84).
2. **`useRouter().push(...)`** — imperative navigation from a function. Used for the login redirect ([site-shell.tsx:22,31](components/layout/site-shell.tsx#L22)), new-arrivals product clicks ([new-arrivals.tsx:12-14](features/home/components/new-arrivals.tsx#L12-L14)), and color-swatch switching ([product-details-client.tsx:69-71](features/home/components/product-details-client.tsx#L69-L71)).
3. **Hash anchors + smooth scrolling** — links like `/#collections` or `/#new-arrivals` jump to a section `id` on the home page. `html { scroll-behavior: smooth; scroll-padding-top: 80px; }` ([globals.css:53-56](app/globals.css#L53-L56)) makes the scroll animate and stop just below the sticky header. The hero's "EXPLORE COLLECTION" button uses a plain `<a href="#new-arrivals">` ([hero-section.tsx:30-35](features/home/components/hero-section.tsx#L30-L35)); the brand logo scrolls to top with `window.scrollTo` when already home ([header.tsx:34-43](components/layout/header.tsx#L34-L43)).

---

## 6. The application flow (user journeys)

### 6.1 Browsing the home page

1. Layout + providers mount (see §4).
2. `HeroSection` paints a background image via inline `style` ([hero-section.tsx:5-9](features/home/components/hero-section.tsx#L5-L9)) with a dark overlay (`bg-background/35`).
3. `CategorySection` renders three `ProductRow`s from the mock catalog ([category-section.tsx:23-38](features/home/components/category-section.tsx#L23-L38)).
4. Each `ProductRow` maps products → cards with image (`Link` to the detail page), heart button, size buttons, price, ADD TO CART ([product-row.tsx:71-187](features/home/components/product-row.tsx#L71-L187)).
5. `NewArrivalsSection` shows one featured product + three supporting products from `oversizedProducts` ([new-arrivals.tsx:9-10](features/home/components/new-arrivals.tsx#L9-L10)).

### 6.2 Opening a product detail page

1. Clicking a product navigates to `/products/<id>`.
2. [app/products/[id]/page.tsx](app/products/[id]/page.tsx) is a **Server Component**. It receives `params` as a **Promise** ([page.tsx:18-22](app/products/[id]/page.tsx#L18-L22)) and awaits it inside an async child component ([page.tsx:47-48](app/products/[id]/page.tsx#L47-L48)).
3. It merges the three collections into `allProducts`, finds the product by `Number(id)` ([page.tsx:12-16,50-52](app/products/[id]/page.tsx#L12-L16)), and calls `notFound()` if no match ([page.tsx:54](app/products/[id]/page.tsx#L54)) — Next shows its built-in 404 page.
4. The result streams inside `<Suspense>` with a "Loading product details..." fallback ([page.tsx:30-32,39-45](app/products/[id]/page.tsx#L30-L32)).
5. `ProductDetailsClient` gets **serializable data** (`product`, `relatedProducts`) as props ([page.tsx:64-69](app/products/[id]/page.tsx#L64-L69)) and provides all interactivity: size state, swatches that navigate between colors, wishlist toggle, add to cart.

### 6.3 Adding an item to the cart

```
ProductRow (or PDP / Wishlist)
   │  user picks a size  → setSelectedSizes(...)        (local UI state)
   │  user clicks ADD TO CART
   ▼
handleAddToCart(product)
   │  no size selected? → alert("Please select a size.") and stop
   ▼
useCart().addToCart({productId, name, price, image, size})
   ▼
CartProvider updates state:  setCartItems(prev => …)
   │  same productId + size already in cart? → quantity + 1
   │  otherwise → append {…item, quantity: 1}
   ▼
React re-renders every consumer of the context:
   ├─ Header badge   → cartCount (sum of quantities)    [header.tsx:85-89]
   ├─ Cart page      → rows, quantities, totals
   ▼
useEffect([cartItems]) → saves to localStorage "threads-cart"
```

Implemented in [cart-context.tsx:52-69](features/cart/context/cart-context.tsx#L52-L69); the header badge is capped at "99+" ([header.tsx:85-89](components/layout/header.tsx#L85-L89)).

### 6.4 Cart page operations

[cart-page.tsx](features/cart/components/cart-page.tsx) consumes the cart context:

- Empty state with "EXPLORE COLLECTIONS" link ([cart-page.tsx:21-30](features/cart/components/cart-page.tsx#L21-L30)).
- Quantity +/− buttons call `updateQuantity`; the minus button is `disabled` at quantity 1 ([cart-page.tsx:64-97](features/cart/components/cart-page.tsx#L64-L97)).
- Trash button calls `removeFromCart(productId, size)` ([cart-page.tsx:100-109](features/cart/components/cart-page.tsx#L100-L109)).
- Order summary shows `cartCount` and `cartTotal` (both derived with `reduce`) plus a "PROCEED TO CHECKOUT" placeholder button ([cart-page.tsx:121-152](features/cart/components/cart-page.tsx#L121-L152)).

### 6.5 Wishlist flow

- Heart buttons call `isInWishlist` to decide add vs. remove ([product-row.tsx:50-62](features/home/components/product-row.tsx#L50-L62)).
- Filled heart styling is driven by the same check ([product-row.tsx:98-103](features/home/components/product-row.tsx#L98-L103)).
- Wishlist page maps saved items back to full products (to get `sizes`), renders the shared size-picker CSS, and adds to cart through the cart context ([wishlist-page.tsx:81-165](features/wishlist/components/wishlist-page.tsx#L81-L165)).

### 6.6 Login flow

```
Header "PROFILE" button
   │  clicked → onOpenLogin → SiteShell.handleProfileClick()   [site-shell.tsx:18-26]
   ▼
localStorage.getItem("isLoggedIn") === "true" ?
   ├─ YES → router.push("/profile")
   └─ NO  → setIsLoginOpen(true) → <LoginModal/> renders
                │
                │  user submits form → handleLogin()  [login-modal.tsx:21-38]
                │  compares against demo credentials (demo@threads.com / Threads@123)
                ├─ match   → onLoginSuccess()
                │              └→ SiteShell: localStorage.setItem("isLoggedIn","true")
                │                 setIsLoginOpen(false) + router.push("/profile")
                └─ mismatch → setError("Invalid username or password…") shown with role="alert"
```

Notes: the modal closes on overlay click (`onClick={onClose}`) and stops propagation inside the box so clicks on the form don't close it ([login-modal.tsx:41-48](components/auth/login-modal.tsx#L41-L48)). The password field is a controlled input whose `type` flips between `password`/`text` ([login-modal.tsx:109-128](components/auth/login-modal.tsx#L109-L128)). Google sign-in and "Create Account" are UI-only placeholders.

### 6.7 Profile section switching

[profile-layout.tsx](features/profile/components/profile-layout.tsx) holds one piece of state, `activeSection` ([profile-layout.tsx:8](features/profile/components/profile-layout.tsx#L8)). The sidebar is a **controlled component**: it receives `activeSection` + `onSectionChange` and only reports clicks ([profile-sidebar.tsx:21-59](features/profile/components/profile-sidebar.tsx#L21-L59)). The layout renders the matching section with a `switch` ([profile-layout.tsx:14-132](features/profile/components/profile-layout.tsx#L14-L132)) — no routing involved; it is pure state-driven UI.

---

## 7. React concepts you used

### 7.1 Components & JSX

**What:** A component is a function returning JSX (HTML-like syntax that compiles to `React.createElement` calls). Components are the reusable building blocks of the whole UI.

**Where:** Every file in the project. The simplest example is [HeroSection](features/home/components/hero-section.tsx#L2) — a component with no props, no state, just markup. `CategorySection`, `Footer`, `Page` files are similar.

**Tip:** Components must start with a capital letter (`HeroSection`, not `heroSection`) so JSX can tell them apart from HTML tags.

### 7.2 Props (typed) & destructuring

**What:** Props are the read-only inputs a component receives from its parent — like function arguments for components.

**Where:**

- [product-row.tsx:19-24](features/home/components/product-row.tsx#L19-L24) — `ProductRowProps` declares `title: string` and `products: Product[]`; the function destructures them: `{ title, products }`.
- Call site: [category-section.tsx:24-27](features/home/components/category-section.tsx#L24-L27) passes `title="Oversized T-Shirts" products={oversizedProducts}`.
- Callback props: `LoginModal` receives `onClose` / `onLoginSuccess` as functions typed `() => void` ([login-modal.tsx:7-10](components/auth/login-modal.tsx#L7-L10)).

**Rule of thumb:** Props flow **down**; events flow **up** via callback props.

### 7.3 `children` — composition

**What:** `children` is a special prop: whatever JSX is placed between a component's opening and closing tags.

**Where:**

- [layout.tsx:26-31](app/layout.tsx#L26-L31) — `RootLayout` accepts `children: React.ReactNode`; Next injects the matched page there.
- [site-shell.tsx:10-14,38](components/layout/site-shell.tsx#L38) — `SiteShell` renders `{children}` between `<Header />` and `<Footer />`.

**Why it matters:** This is how the app applies a shared chrome (header/footer/modal) to every route without importing pages into a shell manually.

### 7.4 JSX rules you applied

- **Fragments** `<>…</>` group elements without an extra DOM node — [site-shell.tsx:35-48](components/layout/site-shell.tsx#L35-L48), [profile-layout.tsx:18-114](features/profile/components/profile-layout.tsx#L18-L114).
- **`className`** instead of `class`; **`htmlFor`** instead of `for` ([login-modal.tsx:81-83](components/auth/login-modal.tsx#L81-L83)).
- **Inline `style`** objects for dynamic values — the hero background image string ([hero-section.tsx:6-8](features/home/components/hero-section.tsx#L6-L8)) and dynamic swatch colors ([product-details-client.tsx:118](features/home/components/product-details-client.tsx#L118)).
- **`{/* comments */}`** inside JSX.
- **Expressions in braces:** `{product.price}`, `` `₹${product.price}` ``, ternaries, `&&` guards.

### 7.5 `useState`

**What:** A hook that adds a piece of reactive memory to a component. Calling the setter tells React to re-render with the new value.

**Where (every state in the app):**

| State | File |
| --- | --- |
| Login modal open/closed | [site-shell.tsx:15](components/layout/site-shell.tsx#L15), [app/page.tsx:10](app/page.tsx#L10) |
| Login form fields: username, password, showPassword, error | [login-modal.tsx:16-19](components/auth/login-modal.tsx#L16-L19) |
| Mobile menu open | [header.tsx:24](components/layout/header.tsx#L24) |
| Selected size **per product** — `Record<number, string>` | [product-row.tsx:27-29](features/home/components/product-row.tsx#L27-L29) |
| Selected size on PDP / wishlist | [product-details-client.tsx:31](features/home/components/product-details-client.tsx#L31), [wishlist-page.tsx:26-28](features/wishlist/components/wishlist-page.tsx#L26-L28) |
| Profile active tab | [profile-layout.tsx:8](features/profile/components/profile-layout.tsx#L8) |
| Cart items + initialized flag | [cart-context.tsx:22-23](features/cart/context/cart-context.tsx#L22-L23) |
| Wishlist items + initialized flag | [wishlist-context.tsx:28-29](features/wishlist/context/wishlist-context.tsx#L28-L29) |

**Tip:** The `Record<number, string>` state is a neat pattern — one state object tracks the selected size of *all* products in a row, keyed by product id, instead of one `useState` per card.

### 7.6 Functional state updates (`setX(prev => …)`)

**What:** Passing a function to a setter guarantees you update the **latest** state, even if several updates happen in the same batch.

**Where:**

- [header.tsx:130](components/layout/header.tsx#L130) — `setIsMenuOpen(prev => !prev)`.
- [login-modal.tsx:122](components/auth/login-modal.tsx#L122) — toggle password visibility.
- [product-row.tsx:119-122](features/home/components/product-row.tsx#L119-L122) — `setSelectedSizes(prev => ({...prev, [product.id]: size}))`.
- [cart-context.tsx:53-68](features/cart/context/cart-context.tsx#L53-L68) — `addToCart` computes the new array from `prevItems`.

**Why:** `setCount(count + 1)` twice in a row can lose an update; `setCount(prev => prev + 1)` never does.

### 7.7 `useEffect` — the localStorage persistence pattern

**What:** `useEffect(fn, deps)` runs `fn` after render when any dependency changed. Empty deps `[]` = run once on mount. It is for **side effects** (talking to the outside world: localStorage, subscriptions, timers) — not for computing values.

**Where — implemented twice, identically:**

- [cart-context.tsx:26-42](features/cart/context/cart-context.tsx#L26-L42) — **load once on mount**: read `localStorage["threads-cart"]`, `JSON.parse` it, validate with `Array.isArray`, then `setCartItems`.
- [cart-context.tsx:45-49](features/cart/context/cart-context.tsx#L45-L49) — **save on every change**: whenever `cartItems` changes, write it back as JSON.
- Same pair for the wishlist: [wishlist-context.tsx:32-48](features/wishlist/context/wishlist-context.tsx#L32-L48) and [:51-58](features/wishlist/context/wishlist-context.tsx#L51-L58).

**Why the `isInitialized` flag matters — the classic bug this prevents:**

```
Mount → render with cartItems = []      ← initial state
      → SAVE effect would run and write [] to localStorage  ← would WIPE the saved cart!
      → LOAD effect runs, restores the saved items

Fix: the save effect starts with `if (!isInitialized) return;`
     isInitialized only becomes true after the load effect finishes.
```

This "load once, then save on change, guarded by a ready flag" pattern is the standard way to persist state to localStorage in React.

### 7.8 Derived values (computed, not stored)

**What:** If a value can be calculated from existing state, **don't** put it in its own `useState` — compute it during render.

**Where:**

- `cartCount` (sum of quantities) and `cartTotal` — `cartItems.reduce(...)` at [cart-context.tsx:103-109](features/cart/context/cart-context.tsx#L103-L109).
- `wishlistCount` at [wishlist-context.tsx:85](features/wishlist/context/wishlist-context.tsx#L85).
- `isWishlisted` at [product-details-client.tsx:36](features/home/components/product-details-client.tsx#L36).
- Per-row subtotal `item.price * item.quantity` computed inline at [cart-page.tsx:113-115](features/cart/components/cart-page.tsx#L113-L115).

**Why:** A duplicated piece of state can drift out of sync; a derived value can't.

### 7.9 Context API + custom hooks (`useCart`, `useWishlist`)

**What:** Context lets you share state with a whole subtree without passing props through every level ("prop drilling").

**Where — the full pattern, repeated twice:**

1. **Create** — `createContext<CartContextType | undefined>(undefined)` ([cart-context.tsx:13](features/cart/context/cart-context.tsx#L13)).
2. **Provide** — `CartProvider` holds `useState` + persistence and publishes a value object ([cart-context.tsx:111-125](features/cart/context/cart-context.tsx#L111-L125)).
3. **Mount** — providers wrap the app in the root layout ([layout.tsx:34-38](app/layout.tsx#L34-L38)).
4. **Consume via a custom hook** — `useCart()` calls `useContext` and **throws a helpful error** if used outside the provider ([cart-context.tsx:128-136](features/cart/context/cart-context.tsx#L128-L136)). Same for `useWishlist` ([wishlist-context.tsx:102-110](features/wishlist/context/wishlist-context.tsx#L102-L110)).

Consumers: [header.tsx:22-23](components/layout/header.tsx#L22-L23), [product-row.tsx:25-26](features/home/components/product-row.tsx#L25-L26), [product-details-client.tsx:32-33](features/home/components/product-details-client.tsx#L32-L33), [cart-page.tsx:9-10](features/cart/components/cart-page.tsx#L9-L10), [wishlist-page.tsx:23-24](features/wishlist/components/wishlist-page.tsx#L23-L24).

**Why the `undefined` default + guard is a best practice:** TypeScript forces you to handle `undefined` (strict mode), and the runtime error tells you immediately if you forgot a provider.

**Why the whole tree updates:** every consumer subscribes to the context. When `cartItems` changes, `cartCount` changes, so the header badge and cart page re-render automatically — no manual syncing.

### 7.10 Controlled inputs

**What:** An input is "controlled" when React owns its value: `value={state}` + `onChange={e => setState(e.target.value)}`.

**Where:** Every field in the login modal — username ([login-modal.tsx:88-97](components/auth/login-modal.tsx#L88-L97)) and password ([login-modal.tsx:109-118](components/auth/login-modal.tsx#L109-L118)), with `autoComplete` hints. The size pickers and color swatches are the button equivalent: selected styling and `aria-pressed` are driven by state ([product-row.tsx:114-133](features/home/components/product-row.tsx#L114-L133)).

### 7.11 Forms & events

**What:** React listens with camelCase props (`onClick`, `onChange`, `onSubmit`). The handler receives a SyntheticEvent object; `event.preventDefault()` stops the browser's default behavior (e.g. a form reloading the page).

**Where:**

- Form submit: [login-modal.tsx:21-38,79](components/auth/login-modal.tsx#L21-L38) — `handleLogin(event: React.FormEvent<HTMLFormElement>)`, `event.preventDefault()` first, then validation.
- Typed event objects: `MouseEvent<HTMLAnchorElement>` in [footer.tsx:2,6](components/layout/footer.tsx#L6-L15).
- **`stopPropagation`**: the modal box stops clicks from bubbling to the overlay, which would otherwise close the modal ([login-modal.tsx:47](components/auth/login-modal.tsx#L47)).
- Inline handlers vs. named functions: both appear — e.g. `onClick={() => setShowPassword(prev => !prev)}` at [login-modal.tsx:122](components/auth/login-modal.tsx#L122) and named `handleAddToCart` at [product-row.tsx:143](features/home/components/product-row.tsx#L143).
- Keyboard/submit correctness: the eye and close buttons use `type="button"` so they never submit the form accidentally ([login-modal.tsx:50-57,120-127](components/auth/login-modal.tsx#L50-L57)).

### 7.12 Lists & keys

**What:** Render arrays with `.map()`. Each element needs a stable, unique `key` so React can match items between renders.

**Where:**

- Simple: products by `product.id` ([product-row.tsx:71-72](features/home/components/product-row.tsx#L71-L72)), nav links by label ([header.tsx:56-60](components/layout/header.tsx#L56-L60)), sizes by size string ([product-row.tsx:114-117](features/home/components/product-row.tsx#L114-L117)).
- **Composite key** for cart rows: `` key={`${item.productId}-${item.size}`} `` ([cart-page.tsx:41](features/cart/components/cart-page.tsx#L41)) — necessary because the same product can legitimately appear twice in two sizes.

**Tip:** `index` as key is a last resort; this app uses it only inside `otherProducts.map((product, index) => …)` ([new-arrivals.tsx:65-66](features/home/components/new-arrivals.tsx#L65-L66)) where the list is static.

### 7.13 Conditional rendering

**Where:**

- `&&` guard: login modal visibility ([site-shell.tsx:42](components/layout/site-shell.tsx#L42), [app/page.tsx:38](app/page.tsx#L38)), cart/wishlist badges only when count > 0 ([header.tsx:85-95](components/layout/header.tsx#L85-L95)), error message only when non-empty ([login-modal.tsx:140-144](components/auth/login-modal.tsx#L140-L144)).
- Ternary: empty-cart vs. cart contents ([cart-page.tsx:21-155](features/cart/components/cart-page.tsx#L21-L155)), empty wishlist vs. grid ([wishlist-page.tsx:65-167](features/wishlist/components/wishlist-page.tsx#L65-L167)), heart fill state ([product-row.tsx:98-103](features/home/components/product-row.tsx#L98-L103)), singular/plural "item(s)" ([cart-page.tsx:17](features/cart/components/cart-page.tsx#L17)).
- Object lookup for color→hex mapping with fallback: [product-details-client.tsx:17-25,101-104](features/home/components/product-details-client.tsx#L17-L25).
- Early return: `if (!product) return null;` inside a map ([wishlist-page.tsx:86](features/wishlist/components/wishlist-page.tsx#L86)).

### 7.14 Lifting state up & callback props

**What:** When two components need the same state, move it to their closest common parent and pass data down / events up.

**Where:**

- Login: `SiteShell` owns `isLoginOpen` and *what happens after success*; `Header` only calls `onOpenLogin`, `LoginModal` only calls `onLoginSuccess`/`onClose` ([site-shell.tsx:18-46](components/layout/site-shell.tsx#L18-L46)).
- Profile: `ProfileLayout` owns `activeSection`; `ProfileSidebar` is fully controlled ([profile-layout.tsx:142-146](features/profile/components/profile-layout.tsx#L142-L146)).
- Detail page: the Server Component page fetches the product; the Client Component child owns only UI state.

### 7.15 Composition via config arrays

**What:** Instead of writing repetitive JSX, define the variations as data and `.map()` them.

**Where:**

- `navigationLinks` ([header.tsx:11-15](components/layout/header.tsx#L11-L15)).
- `headerActions` — including **components stored as values**: `{ label: "Profile", icon: UserRound }`, then `const Icon = action.icon; <Icon size={20}/>` ([header.tsx:28-32,67-124](components/layout/header.tsx#L28-L32)). This is a great pattern: icons are just functions, so they can live in data.
- `profileMenu` ([profile-sidebar.tsx:13-19](features/profile/components/profile-sidebar.tsx#L13-L19)).

### 7.16 Immutable updates

**What:** Never mutate state arrays/objects (`cartItems.push(...)` is forbidden). Always create new ones — React compares references to decide what changed.

**Where:** cart operations use `map` / `filter` / spread:

- Update quantity: `.map(item => item.productId === … ? {...item, quantity} : item)` ([cart-context.tsx:88-94](features/cart/context/cart-context.tsx#L88-L94)).
- Add: `.find` → `.map` (existing) or `[...prevItems, {...item, quantity: 1}]` (new) ([cart-context.tsx:53-68](features/cart/context/cart-context.tsx#L53-L68)).
- Remove: `.filter(item => !(…))` ([cart-context.tsx:73-77](features/cart/context/cart-context.tsx#L73-L77)).
- Object spread for per-product size selection ([product-row.tsx:119-122](features/home/components/product-row.tsx#L119-L122)).

### 7.17 Cross-cutting React ideas seen in the code

- **Single source of truth:** the cart lives only in `CartProvider`; every screen derives from it.
- **State placement:** local UI state stays local (`selectedSize` inside each component); shared state goes into context.
- **Same handler, different data:** `ProductRow` is reused three times — one component, one implementation, three data sets.
- **Alerts as placeholder feedback:** `alert(...)` after add-to-cart ([product-row.tsx:35,47](features/home/components/product-row.tsx#L35)) — fine for learning, replace with toasts later.

---

## 8. Next.js concepts you used

> This project runs **Next.js 16.4.6** with the **App Router**. Some APIs differ from older
> Next.js versions and from most tutorials — the repo's `AGENTS.md` warns about exactly this.

### 8.1 App Router file conventions

- A **folder** in `app/` = a URL segment; a **`page.tsx`** file = the UI for that URL.
- A **`layout.tsx`** wraps its folder and all child folders. The root [app/layout.tsx](app/layout.tsx) wraps every route; it stays mounted during navigation (state in its children persists).
- Only `page.tsx` / `layout.tsx` (and a few other reserved names) become routes — the other files are just modules.

### 8.2 Dynamic routes — `[id]`

The folder [app/products/[id]/](app/products/[id]/) matches `/products/1`, `/products/42`, etc. The matched value is available as `params.id`. This is one page file serving all 18 product URLs.

### 8.3 Server Components vs Client Components

- **Server Components (default):** run only on the server, can be `async`, can read data directly, never ship their code to the browser. They cannot use hooks or event handlers.
  Examples: [app/layout.tsx](app/layout.tsx), [app/products/[id]/page.tsx](app/products/[id]/page.tsx), [app/cart/page.tsx](app/cart/page.tsx), [app/wishlist/page.tsx](app/wishlist/page.tsx), [app/profile/page.tsx](app/profile/page.tsx).
- **Client Components (`"use client"`):** opt into the browser bundle. Needed for `useState`, `useEffect`, event handlers, `localStorage`, `window`, `useRouter`.
  Examples: [site-shell.tsx](components/layout/site-shell.tsx), [header.tsx](components/layout/header.tsx), [login-modal.tsx](components/auth/login-modal.tsx), [app/page.tsx](app/page.tsx), every cart/wishlist/profile component, both contexts.
- **The directive covers the whole import graph:** once a file is `"use client"`, everything it imports is also in the client bundle. That's why [footer.tsx](components/layout/footer.tsx) (no directive of its own) can use `window` — it is imported by `SiteShell` and therefore compiled as client code.
- **Passing data across the boundary:** Server → Client props must be serializable. [products/[id]/page.tsx:64-69](app/products/[id]/page.tsx#L64-L69) passes plain product objects to `<ProductDetailsClient>` — correct. Functions cannot be passed that way.

### 8.4 Async `params` (Next 16 breaking change)

In this version, `params` is a **Promise** that must be awaited:

```tsx
// app/products/[id]/page.tsx:18-22
type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

// app/products/[id]/page.tsx:47-48
async function ProductDetails({ params }: ProductDetailsPageProps) {
  const { id } = await params;
```

The `await` lives inside a child async component wrapped in `<Suspense>`, so the rest of the page (and the layout) can render and stream before the params are resolved.

### 8.5 Streaming & `<Suspense>`

`<Suspense fallback={...}>` shows a fallback while an async subtree is still resolving, then streams in the real content. Used at [products/[id]/page.tsx:30-32](app/products/[id]/page.tsx#L30-L32) with a loading message marked `aria-live="polite"` ([page.tsx:39-45](app/products/[id]/page.tsx#L39-L45)).

### 8.6 `notFound()`

Calling `notFound()` ([page.tsx:54](app/products/[id]/page.tsx#L54)) aborts rendering and shows Next's built-in 404 for unknown product ids. A custom `not-found.tsx` is not implemented yet (see §13).

### 8.7 Fonts — `next/font/google`

[layout.tsx:9-18](app/layout.tsx#L9-L18) loads two font families with selected weights and subsets, exposes them as CSS variables, and attaches those variables to `<html>`. Benefits: fonts are self-hosted (no request to Google at runtime), no flash of unstyled text, no layout shift.

### 8.8 Metadata API

`export const metadata` in the root layout ([layout.tsx:20-24](app/layout.tsx#L20-L24)) sets the page title and description. Next injects the corresponding tags into `<head>`.

### 8.9 `Link` and `useRouter`

- [`next/link`](components/layout/header.tsx#L3) gives client-side navigation with prefetching — the app never does a full reload for internal links.
- [`next/navigation`'s `useRouter`](components/layout/site-shell.tsx#L4) gives programmatic navigation (`router.push`) for click handlers.
- Rule of thumb: if the user is *following a link*, use `<Link>`; if navigation is a *consequence of an action*, use `router.push`.

### 8.10 `next.config.ts` — what each option does

```ts
// next.config.ts
experimental: { agentFeedback: true },  // dev-time agent feedback tooling
cacheComponents: true,                  // newer opt-in caching model (Cache Components)
partialPrefetching: true,               // required alongside cacheComponents in this version;
                                        // router prefetches each route's static App Shell
turbopack: { rules: { "*.css": … } },   // compile CSS with @tailwindcss/turbopack
```

Per the bundled docs: `partialPrefetching` should be set **explicitly** (leaving it unset logs a warning), and both options will become the default in the next major version. This app enables them but doesn't use caching directives yet — all data is static/local, so there is nothing to cache server-side.

### 8.11 Turbopack

Turbopack — the Rust-based bundler — is the **default bundler** in this Next.js version (docs: *"`next dev`: Starts the development server using Turbopack (default bundler)"*; Webpack only via `--webpack`). Nothing to configure to get it; the only explicit mention is the Tailwind CSS loader rule in [next.config.ts:10-17](next.config.ts#L10-L17).

### 8.12 Static files & images

Files in [public/](public/) are served from the site root: `public/images/products/x.png` → `/images/products/x.png`. The app uses plain `<img>` tags with those paths. That works, but `next/image` (`<Image>`) would add automatic resizing, modern formats, and lazy loading — see §13.

### 8.13 Not used (yet) — your growth areas

Route handlers (`app/api/…/route.ts`), server actions, `loading.tsx` / `error.tsx` / `not-found.tsx` conventions, `middleware.ts`/`proxy.ts`, per-page metadata, `dynamic()` imports, `next/image`, and the `use cache` directive are all absent from the codebase. They are natural next learning steps.

---

## 9. Styling system

The app layers **four** styling mechanisms:

### 9.1 Design tokens — [globals.css:8-26](app/globals.css#L8-L26)

CSS custom properties define the brand once:

```css
:root {
  --background: #0c2027;   /* deep teal */
  --surface: #172f38;
  --accent: #c7b995;       /* sand gold */
  --foreground: #f4f0e8;
  --muted: #879397;
  --font-heading: var(--font-cormorant);
  --font-body: var(--font-manrope);
  --page-width: 1440px;
  --page-padding: 5%;
}
```

### 9.2 Tailwind v4 theme mapping — [globals.css:32-41](app/globals.css#L32-L41)

`@theme inline` connects the tokens to Tailwind's utility generator, which is why classes like `bg-background`, `text-foreground`, `text-accent`, `text-muted`, `border-accent` exist. `@import "tailwindcss"` at the top loads Tailwind itself.

### 9.3 Tailwind utilities in JSX

Examples: `container` (custom utility, [globals.css:104-109](app/globals.css#L104-L109)), `min-h-screen flex flex-col` on `<body>` ([layout.tsx:33](app/layout.tsx#L33)), responsive `text-7xl md:text-9xl` ([app/page.tsx:26](app/page.tsx#L26)), opacity modifiers `bg-background/35` ([hero-section.tsx:10](features/home/components/hero-section.tsx#L10)), arbitrary values `tracking-[0.3em]`, `min-h-[75vh]`, `text-[11px]`, and hover/focus variants `hover:bg-accent`, `group-hover:*`.

### 9.4 Per-component plain CSS files

Eleven CSS files (~1,900 lines) are imported directly from components — [header.css](components/layout/header.css), [footer.css](components/layout/footer.css), [login-modal.css](components/auth/login-modal.css), [cart-page.css](features/cart/components/cart-page.css), [new-arrivals.css](features/home/components/new-arrivals.css), [product-row.css](features/home/components/product-row.css), [product-details-client.css](features/home/components/product-details-client.css), [profile-layout.css](features/profile/components/profile-layout.css), [profile-sidebar.css](features/profile/components/profile-sidebar.css), [wishlist-page.css](features/wishlist/components/wishlist-page.css), [products/[id]/page.css](app/products/[id]/page.css).

Key facts about these files:

- **They are global CSS, not CSS Modules.** Class names are not scoped by the bundler, so the project fakes scoping with **prefixes**: `.header-*`, `.footer-*`, `.login-*`, `.cart-*`, `.pdp-*` (product detail page), `.new-arrivals-*`, `.product-*`, `.profile-*`, `.wishlist-*`, `.threads-*`. Consistent prefixes are the manual version of what CSS Modules do automatically (`.module.css` + `styles.foo`).
- Next's docs recommend global CSS for truly global styles, Tailwind for most component styling, and **CSS Modules for scoped custom CSS** — this project is a good moment to compare the two approaches.
- Reusable patterns inside them: **media queries** (`@media (min-width: 640px)` etc.), **`backdrop-filter: blur(12px)` + `color-mix()`** for the sticky translucent header ([header.css:1-9](components/layout/header.css#L1-L9)), `transition` on hover states, and `:focus-visible` outlines ([globals.css:235-240](app/globals.css#L235-L240)).
- Shared button styling used by both product rows and the wishlist lives in globals as `.threads-action-*` ([globals.css:129-244](app/globals.css#L129-L244)) — a cross-feature component style.

### 9.5 Layout & responsive details

- `.container` centralizes max-width `1440px` + `5%` side padding ([globals.css:104-109](app/globals.css#L104-L109)).
- The site header is `position: sticky` with a blurred, semi-transparent background ([header.css](components/layout/header.css)).
- Mobile support: a hamburger menu (`Menu`/`X` icons) toggles a mobile nav panel ([header.tsx:128-156](components/layout/header.tsx#L128-L156)); grids collapse via media queries in the component CSS files.

---

## 10. Data layer & persistence

### 10.1 The mock catalog — [features/home/data/product.ts](features/home/data/product.ts)

- Three exported arrays — `oversizedProducts` (ids 1–6, ₹599), `regularFitProducts` (ids 7–12, ₹399), `unisexProducts` (ids 13–18, ₹499).
- Each entry: `{ id, name, price, color, image, sizes }` typed as `Product`, a type declared in the component that first needs it ([product-row.tsx:10-17](features/home/components/product-row.tsx#L10-L17)) and re-exported through the data file's import.
- Consumers: [category-section.tsx](features/home/components/category-section.tsx), [new-arrivals.tsx](features/home/components/new-arrivals.tsx), [products/[id]/page.tsx](app/products/[id]/page.tsx), [wishlist-page.tsx](features/wishlist/components/wishlist-page.tsx).
- The product detail page builds a combined `allProducts` list to search ids ([page.tsx:12-16](app/products/[id]/page.tsx#L12-L16)); the wishlist page does the same to recover `sizes` for saved items ([wishlist-page.tsx:16-20](features/wishlist/components/wishlist-page.tsx#L16-L20)).

**Teaching note:** in a larger app, `Product` would live in a dedicated `types/` file (like `CartItem` does) rather than inside `product-row.tsx`. Not a bug — just a refactor to try.

### 10.2 Cart data model — [cart-types.ts](features/cart/types/cart-types.ts)

```ts
export type CartItem = {
  productId: number; name: string; price: number;
  image: string; size: string; quantity: number;
};
```

`CartContextType` defines the whole context contract: state fields plus functions. Note `addToCart(item: Omit<CartItem, "quantity">)` — the caller supplies everything **except** `quantity`, and the provider adds `quantity: 1` itself ([cart-context.tsx:52](features/cart/context/cart-context.tsx#L52)). The cart's identity key is **(productId + size)**, not productId alone — that's why remove/update functions take both.

### 10.3 Wishlist data model — [wishlist-types.ts](features/wishlist/types/wishlist-types.ts)

Same idea, but an item stores the product's `sizes` array (so the wishlist page can render size buttons) and identity is just `productId`.

### 10.4 Persistence

| localStorage key | Written where | Read where |
| --- | --- | --- |
| `threads-cart` | [cart-context.tsx:45-49](features/cart/context/cart-context.tsx#L45-L49) | [cart-context.tsx:26-42](features/cart/context/cart-context.tsx#L26-L42) |
| `threads-wishlist` | [wishlist-context.tsx:51-58](features/wishlist/context/wishlist-context.tsx#L51-L58) | [wishlist-context.tsx:32-48](features/wishlist/context/wishlist-context.tsx#L32-L48) |
| `isLoggedIn` (`"true"`/absent) | [site-shell.tsx:29](components/layout/site-shell.tsx#L29) | [site-shell.tsx:19](components/layout/site-shell.tsx#L19) |

All reads are wrapped in `try/catch`, and parsed data is validated (`Array.isArray`) before being trusted — a good habit even with localStorage.

### 10.5 Auth placeholder

- Demo credentials hardcoded in the modal: `demo@threads.com` / `Threads@123` ([login-modal.tsx:25-27](components/auth/login-modal.tsx#L25-L27)).
- "Session" = a localStorage string flag; logout (profile) is not implemented yet — it just alerts ([profile-layout.tsx:10-12](features/profile/components/profile-layout.tsx#L10-L12)).
- The code comments say Firebase will replace this later; [auth-provider.tsx](components/auth/auth-provider.tsx) is an empty placeholder for that future context.
- Accurate framing for learning: this is UI flow practice, not authentication. Nothing is protected server-side.

---

## 11. TypeScript patterns

- **Type aliases for props and models** — `type ProductRowProps = {...}`, `type CartItem = {...}`, `type CartContextType = {...}`.
- **`Omit<T, K>`** — `Omit<CartItem, "quantity">` removes one field from a type ([cart-types.ts:12](features/cart/types/cart-types.ts#L12)).
- **`Record<K, V>`** — `Record<number, string>` for per-product size selection ([product-row.tsx:27](features/home/components/product-row.tsx#L27-L27)); **`ReactNode`** for children, **`React.FormEvent<HTMLFormElement>` / `MouseEvent<HTMLAnchorElement>`** for typed events.
- **`unknown` + narrowing** — parsed localStorage is typed `unknown`, then narrowed with `Array.isArray` before the cast ([cart-context.tsx:31-35](features/cart/context/cart-context.tsx#L31-L35)). Safer than casting blindly.
- **`typeof` element type** — `item: (typeof wishlistItems)[number]` derives the item type from the state array ([wishlist-page.tsx:30](features/wishlist/components/wishlist-page.tsx#L30)).
- **Optional/undefined-aware code** — `context` is `T | undefined`; the custom hooks throw if undefined, and TypeScript narrows the type after the check.
- **`strict: true`** in [tsconfig.json:7](tsconfig.json#L7) — non-null, implicit-any, and null checks are all enforced.
- **Path alias `@/*`** ([tsconfig.json:21-23](tsconfig.json#L21-L23)) — `@/features/cart/context/cart-context` = `<repo>/features/cart/context/cart-context`. Absolute imports, no `../../..` chains.
- **`import type`** — type-only imports (e.g. [layout.tsx:2](app/layout.tsx#L2)) are erased at compile time and never bundled.

---

## 12. Accessibility patterns

The app consistently applies these attributes — worth knowing each one's purpose:

| Attribute | Purpose | Example |
| --- | --- | --- |
| `aria-label` | Names an icon-only button | Heart, cart, close, quantity controls ([header.tsx:76](components/layout/header.tsx#L76), [login-modal.tsx:53](components/auth/login-modal.tsx#L53)) |
| `aria-pressed` | Toggle state for size/color buttons | [product-row.tsx:124](features/home/components/product-row.tsx#L124) |
| `aria-current="page"` | Marks the active nav item | Profile sidebar ([profile-sidebar.tsx:49](features/profile/components/profile-sidebar.tsx#L49)) |
| `aria-expanded` | Open/closed state of the mobile menu | [header.tsx:133](components/layout/header.tsx#L133) |
| `aria-live="polite"` | Announces loading text to screen readers | PDP fallback ([page.tsx:41](app/products/[id]/page.tsx#L41)) |
| `role="alert"` | Announces the login error immediately | [login-modal.tsx:141](components/auth/login-modal.tsx#L141) |
| `alt` text | Describes every image | [product-row.tsx:82](features/home/components/product-row.tsx#L82) |
| `:focus-visible` | Visible keyboard focus ring | [globals.css:235-240](app/globals.css#L235-L240) |
| Semantic elements | `header`, `nav`, `main`, `section`, `aside`, `footer` | Throughout |
| `<label htmlFor>` | Ties labels to inputs | [login-modal.tsx:81-95](components/auth/login-modal.tsx#L81-L95) |

Missing (good next exercises): focus trapping in the modal, closing it with the Escape key, and returning focus to the trigger afterward.

---

## 13. Scaffolded-but-unfinished files & your next challenges

Honest inventory of what exists but isn't wired up — each is a ready-made learning task:

| Item | Where | Status / challenge |
| --- | --- | --- |
| `auth-provider.tsx` | [components/auth/auth-provider.tsx](components/auth/auth-provider.tsx) | Empty file. Challenge: build an `AuthProvider`/`useAuth` context (mirroring cart), then read `isLoggedIn` through it instead of `localStorage` calls in `SiteShell`. |
| `cart-items.tsx`, `cart-summary.tsx` | [features/cart/components/](features/cart/components/) | Empty files. The cart UI in `cart-page.tsx` is one big component — challenge: split it into a `CartItems` list and a `CartSummary` aside, passing state via props or context. |
| Home page login modal | [app/page.tsx:10,38-43](app/page.tsx#L38-L43) | `isLoginOpen` is never set to `true`, so this modal never appears. The *real* login lives in `SiteShell`/`Header`. Challenge: delete the dead code — or wire the home page's own trigger deliberately. |
| Footer links | [footer.tsx:42-56](components/layout/footer.tsx#L42-L56) | `/about`, `/support`, `/contact`, `/faqs` don't exist → built-in 404. Challenge: create the routes, or a shared `not-found.tsx`. |
| Buy Now / checkout / Google / Create Account / Forgot Password | product-row, cart-page, login-modal | UI-only buttons. Challenge: add behavior (or disable them clearly). |
| Logout | [profile-layout.tsx:10-12](features/profile/components/profile-layout.tsx#L10-L12) | Only alerts. Challenge: clear `isLoggedIn`, redirect, show logged-out UI. |
| Route protection | [app/profile/page.tsx](app/profile/page.tsx) | `/profile` opens by direct URL even when logged out. Challenge: check the flag (client-side) or move to a cookie + server check. |
| `next/image` | all product images | Currently plain `<img>`. Challenge: migrate to `<Image>` with `width`/`height` (images live in `public/images/`). |
| Missing conventions | `app/` | No `loading.tsx`, `error.tsx`, `not-found.tsx`, route handlers, or server actions yet — each is a documented Next.js concept worth trying. |
| `Product` type location | [product-row.tsx:10-17](features/home/components/product-row.tsx#L10-L17) | Living in a component file; move to `features/home/types/product.ts` for symmetry with cart/wishlist. |
| Feedback via `alert()` | product-row, PDP, wishlist, profile | Replace with a toast/notification pattern (state + `useEffect` timer). |

---

## 14. Concept checklist

| Concept | Status | Where |
| --- | --- | --- |
| Function components & JSX | ✅ Used | Everywhere |
| Props, typed props, destructuring | ✅ Used | product-row, login-modal, profile-sidebar |
| `children` composition | ✅ Used | layout.tsx, site-shell.tsx |
| Fragments | ✅ Used | site-shell, profile-layout |
| `useState` | ✅ Used | 9+ locations |
| Functional updates | ✅ Used | header, login-modal, cart-context |
| `useEffect` | ✅ Used | cart-context, wishlist-context |
| Context API + custom hooks | ✅ Used | cart-context, wishlist-context |
| Derived state (`reduce`) | ✅ Used | cart-context |
| Controlled inputs | ✅ Used | login-modal |
| Forms + `preventDefault` | ✅ Used | login-modal |
| Conditional rendering (`&&`, ternary) | ✅ Used | header, cart-page, wishlist-page |
| Lists & keys (incl. composite) | ✅ Used | product-row, cart-page |
| Events (`stopPropagation`, typed events) | ✅ Used | login-modal, footer |
| Lifting state up / callback props | ✅ Used | site-shell, profile-layout |
| Config-array composition | ✅ Used | header, profile-sidebar |
| Immutable updates (`map`/`filter`/spread) | ✅ Used | cart-context |
| App Router file conventions | ✅ Used | app/ |
| Root layout | ✅ Used | app/layout.tsx |
| Dynamic routes `[id]` | ✅ Used | app/products/[id] |
| Server vs Client Components | ✅ Used | throughout |
| Async `params` (Next 16) | ✅ Used | products/[id]/page.tsx |
| `<Suspense>` streaming | ✅ Used | products/[id]/page.tsx |
| `notFound()` | ✅ Used | products/[id]/page.tsx |
| `next/font/google` | ✅ Used | app/layout.tsx |
| Metadata API | ✅ Used | app/layout.tsx |
| `<Link>` prefetch navigation | ✅ Used | header, footer, cards |
| `useRouter` | ✅ Used | site-shell, new-arrivals, PDP |
| `next.config.ts` options | ✅ Used | next.config.ts |
| localStorage persistence | ✅ Used | both contexts |
| Tailwind v4 + `@theme` | ✅ Used | globals.css + JSX |
| Plain component CSS + prefixes | ✅ Used | 11 CSS files |
| `aria-*` accessibility | ✅ Used | throughout |
| `next/image` | ⬜ Not yet | — |
| Route handlers / server actions | ⬜ Not yet | — |
| `loading.tsx` / `error.tsx` / `not-found.tsx` | ⬜ Not yet | — |
| Auth context | 🟡 Scaffolded | auth-provider.tsx (empty) |
| Cart subcomponents | 🟡 Scaffolded | cart-items.tsx, cart-summary.tsx (empty) |

---

## 15. Glossary

| Term | Meaning |
| --- | --- |
| **App Router** | Next.js's routing system where folders in `app/` define URLs and `page.tsx`/`layout.tsx` files define UI. Default in modern Next.js versions. |
| **Server Component** | A component that renders only on the server. Default in the App Router; can be `async`; ships no JavaScript; no hooks/events. |
| **Client Component** | A component marked `"use client"` that is bundled for the browser, enabling state, effects, events, and browser APIs. Also prerendered on the server initially. |
| **RSC Payload** | A compact serialized description of the rendered Server Component tree, plus placeholders/references for Client Components and their props. Used by the browser to reconcile and update the UI. |
| **Hydration** | React's process of attaching event handlers to server-rendered HTML so the static page becomes interactive. |
| **Streaming** | Sending the page to the browser in chunks as parts finish rendering; `<Suspense>` marks where a chunk can arrive late with a fallback in the meantime. |
| **Prefetching** | Loading a linked route's data in the background before the user clicks; with partial prefetching, Next prefetches each route's static App Shell by default. |
| **Route segment** | One URL part mapped to one folder in `app/` (e.g. `products`, `[id]`). |
| **Dynamic route** | A folder like `[id]` that matches any value in that position and exposes it via `params`. |
| **Layout** | Shared UI wrapping a segment and its children; stays mounted across navigation. |
| **Turbopack** | The Rust-based bundler that is the default in this Next.js version (replaces Webpack for dev and build unless `--webpack`). |
| **Hook** | A React function starting with `use` that connects a component to React features (`useState`, `useEffect`, `useContext`). Custom hooks (like `useCart`) package reusable hook logic. |
| **Context** | React's mechanism to share values with an entire subtree without prop drilling (`createContext` + `<Provider>` + `useContext`). |
| **Derived state** | A value computed from existing state during render instead of being stored separately. |
| **Controlled component** | A form element whose value is owned by React state and updated through `onChange`. |
| **Lifting state up** | Moving shared state to the closest common parent and passing it down via props / up via callbacks. |
| **CSS Modules** | Next.js's scoped CSS option (`.module.css` → class names hashed per component). Not used here — this project uses global CSS with prefixed class names instead. |
| **`cacheComponents` / `partialPrefetching`** | This Next.js version's newer caching and prefetching model, enabled in `next.config.ts`. Docs note both become defaults in the next major release. |
