# Full Dynamic Storefront Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate every remaining hardcoded `PRODUCTS` / `getProductBySlug` / mock auth / mock review reference across the Next.js 16 app so the entire storefront runs live from ERPNext (`ssp_storefront`) when `STOREFRONT_DATA_SOURCE=erpnext`, while keeping `STOREFRONT_DATA_SOURCE=mock` working offline for UI/design iteration.

**Architecture:** Hydrate one server-fetched `StoreCatalogPayload` (`products`, `categories`, `storeConfig`, `source`) inside `app/[locale]/layout.tsx` via `getCatalogSafe()`, expose it through a thin headless `StorefrontProvider` context in `components/providers.tsx` for client-side consumers (`command-search`, `cart-drawer`, `checkout-client`, `order-item-row`, `account-client`, `announcement-bar`), and pass `products` / `storeConfig` directly as props into Server Component pages (`/`, `/shop`, `/shop/[category]`, `/calculator`). Wire `auth-provider.tsx` and `reviews-provider.tsx` to the existing BFF endpoints under `app/api/auth/*`, `app/api/account/*`, and `app/api/storefront/reviews`.

**Tech Stack:** Next.js 16 (App Router, Turbopack, React 19), TypeScript, `next-intl`, Vitest, existing `lib/storefront/` Ports & Adapters layer, existing `ssp_storefront` Frappe v16 APIs.

**Spec:** Existing architecture in `feat/erpnext-integration` (commit `f953101`) + `ssp_storefront` (commit `b1a3348`).

## Global Constraints

- Keep all visual JSX, Tailwind classes, animations, and RTL behavior untouched — only swap data sources and props.
- Components in `components/` and `app/[locale]/` must NEVER import from `lib/erpnext/*` or expose ERPNext API keys.
- `STOREFRONT_DATA_SOURCE=mock` must continue rendering local seed data cleanly offline.
- In `erpnext` mode, **never** silently mix dummy products from `@/data/catalog` into live `/shop` or `/` responses.
- Keep `pnpm.cmd test`, `pnpm.cmd typecheck`, and `pnpm.cmd build` passing after every phase.

## Review Focus

- When `STOREFRONT_DATA_SOURCE=erpnext` and ERPNext has only 1 published `Website Item` (like `WEB-ITM-0001`), `/shop/inverters` must show **only that 1 real item** and `/shop/panels` must show a clean empty state — NOT dummy catalog items.
- When `STOREFRONT_DATA_SOURCE=erpnext` and `storeConfig.whatsappOtpEnabled` is `false`, `AuthPanel` must clearly disable/label WhatsApp OTP or direct users to Email OTP instead of failing silently.
- Demo Login button in `AuthPanel` must be hidden when `source === "erpnext"` (and `NODE_ENV === "production"`).
- `OrderItemRow`, `CartDrawer`, and `CheckoutClient` must resolve images from the live `StorefrontProvider` catalog first and fall back to `item.image` cleanly (no broken images when an old/localStorage cart item isn't in the live catalog).
- `llms.txt`, `llms-full.txt`, and `/api/markdown` must return live ERPNext products/prices without crashing if ERPNext is temporarily unreachable.

---

### Task 1: Strict Live Mode in `getCatalogSafe()` + `StorefrontProvider`

**Files:**
- Modify: `lib/storefront/index.ts`
- Create: `components/storefront-provider.tsx`
- Modify: `components/providers.tsx`
- Modify: `app/[locale]/layout.tsx`
- Modify: `components/site-header.tsx` (pass `storeConfig.announcement` to `AnnouncementBar`)
- Test: `lib/storefront/__tests__/catalog-safe.test.ts`

**Interfaces:**
- Consumes: `getCatalogSafe(): Promise<StoreCatalogPayload>`, `DEFAULT_STORE_CONFIG`
- Produces: `StorefrontProvider({ initialCatalog, children })`, `useStorefront(): { products, categories, storeConfig, source, getProductBySlug(slug), getProductById(id) }`

- [ ] **Step 1: Write the failing test** verifying `getCatalogSafe()` returns live empty `products: []` instead of dummy mock products when `STOREFRONT_DATA_SOURCE=erpnext` and ERPNext responds cleanly with 0 published items (only falls back to mock if ERPNext throws a network error during build/outage).
- [ ] **Step 2: Run `pnpm.cmd test`** and verify the new test fails.
- [ ] **Step 3: Update `lib/storefront/index.ts`** to return the real live payload even when `live.products.length === 0`. Keep the `try/catch` fallback solely for unreachable build/outage errors.
- [ ] **Step 4: Create `components/storefront-provider.tsx`** (`"use client"`) exposing `useStorefront()` with `getProductBySlug` and `getProductById` memoized via `Map`.
- [ ] **Step 5: Hydrate in `app/[locale]/layout.tsx` → `components/providers.tsx` → `AnnouncementBar`** (reading `storeConfig.announcement` inside `AnnouncementBar` if no explicit prop is passed).
- [ ] **Step 6: Run `pnpm.cmd test && pnpm.cmd typecheck`** — Expected: PASS.
- [ ] **Step 7: Commit** — `feat: add StorefrontProvider and stop mixing mock items in live mode`.

---

### Task 2: Shop & Category Pages (`/shop`, `/shop/[category]`)

**Files:**
- Modify: `app/[locale]/shop/page.tsx`
- Modify: `app/[locale]/shop/[category]/page.tsx`
- Modify: `components/shop-catalog.tsx`

**Interfaces:**
- Consumes: `StorefrontProduct[]` via `getCatalogSafe()` prop (or `useStorefront()`)
- Produces: `ShopCatalog({ initialCategory?: ProductCategorySlug, products?: StorefrontProduct[] })`

- [ ] **Step 1: Update `app/[locale]/shop/page.tsx`** and `app/[locale]/shop/[category]/page.tsx` to fetch `{ products }` via `getCatalogSafe()` and pass `products` into `<ShopCatalog />`.
- [ ] **Step 2: Update `components/shop-catalog.tsx`** to read from `products ?? storefront.products` (removing `PRODUCTS` import from `@/data/catalog`), derive `maxCatalogPrice` dynamically from `products` (min `250000` ceiling, rounded up to nearest `25000`), and compute `brands` from the live list.
- [ ] **Step 3: Verify empty state** renders cleanly when a category (e.g., `/shop/panels`) has 0 published items in ERPNext.
- [ ] **Step 4: Run `pnpm.cmd typecheck`** — Expected: PASS.
- [ ] **Step 5: Commit** — `feat: wire /shop and /shop/[category] to live ERPNext catalog`.

---

### Task 3: Homepage Featured Products Grid

**Files:**
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Replace static `PRODUCTS` import** in `app/[locale]/page.tsx` with `const { products } = await getCatalogSafe()`.
- [ ] **Step 2: Select featured products dynamically:** prefer `CURATED_SHOP_SLUGS` matches if present, otherwise fill up to 4 items from `products.filter((p) => p.featured)` and then `products` (no dummy items leaked when live!).
- [ ] **Step 3: Run `pnpm.cmd typecheck`** — Expected: PASS.
- [ ] **Step 4: Commit** — `feat: wire homepage featured equipment grid to live catalog`.

---

### Task 4: Search, Cart, Checkout & Order Item Image Resolution

**Files:**
- Modify: `components/command-search.tsx`
- Modify: `components/cart-drawer.tsx`
- Modify: `components/checkout-client.tsx`
- Modify: `components/order-item-row.tsx`

- [ ] **Step 1: Update `command-search.tsx`** to read `products` from `useStorefront()` (removes `PRODUCTS` import).
- [ ] **Step 2: Update `cart-drawer.tsx`, `checkout-client.tsx`, and `order-item-row.tsx`** to use `getProductBySlug(item.slug)?.images[0] ?? item.image` from `useStorefront()` (removes `getProductBySlug` import from `@/data/catalog`).
- [ ] **Step 3: Wire live `storeConfig.freeShippingThresholdPkr` & `storeConfig.flatShippingFeePkr`** in `components/checkout-client.tsx` instead of hardcoded `200000` / `2500`.
- [ ] **Step 4: Run `pnpm.cmd typecheck`** — Expected: PASS.
- [ ] **Step 5: Commit** — `feat: wire command search, cart, and checkout config to live storefront context`.

---

### Task 5: Solar & Units Calculators

**Files:**
- Modify: `app/[locale]/calculator/page.tsx`
- Modify: `components/calculator-switcher.tsx`
- Modify: `components/solar-calculator.tsx`
- Modify: `components/units-calculator.tsx`

- [ ] **Step 1: Read `calculator` config & `products` from `useStorefront()`** in `solar-calculator.tsx` and `units-calculator.tsx` (removing hardcoded `PRODUCTS`, `AVG_PKR_PER_UNIT`, `NET_METERING_EXPORT_PKR`, `PEAK_SUN_HOURS`, `UNITS_PER_KW_MONTH`, and `SYSTEM_COSTS` constants — keeping them only as fallbacks when a tier has no live package yet).
- [ ] **Step 2: Match recommended package** by `p.calculatorTierKw === recommendedKw` first, then by slug fallback.
- [ ] **Step 3: Run `pnpm.cmd typecheck`** — Expected: PASS.
- [ ] **Step 4: Commit** — `feat: wire solar and units calculators to live ERPNext rates and packages`.

---

### Task 6: Live Auth, Account Portal & Reviews

**Files:**
- Modify: `components/auth-provider.tsx`
- Modify: `components/auth-panel.tsx`
- Modify: `components/account-client.tsx`
- Modify: `components/reviews-provider.tsx`

- [ ] **Step 1: Update `auth-provider.tsx`** to keep the exact `useAuth()` hook surface:
  - In `source === "erpnext"`: hydrate session on mount from `GET /api/auth/session` + `GET /api/account/overview`, wire `signOut` → `POST /api/auth/logout`, `updateProfile` → `PATCH /api/account/profile`, `addAddress`/`removeAddress` → `/api/account/addresses`, and `toggleWishlist` → `POST /api/account/wishlist`.
  - Keep `localStorage` behavior strictly when `source === "mock"`.
- [ ] **Step 2: Update `auth-panel.tsx`** to call `POST /api/auth/otp/request` and `POST /api/auth/otp/verify` when `source === "erpnext"`, disable the WhatsApp tab with a clear note when `!storeConfig.whatsappOtpEnabled`, and hide Demo Login when `source === "erpnext"`.
- [ ] **Step 3: Update `reviews-provider.tsx` and `account-client.tsx`** to read `products` from `useStorefront()` (removing static `PRODUCTS` import), fetch live reviews from `GET /api/storefront/reviews` in `erpnext` mode, and submit new reviews via `POST /api/storefront/reviews`.
- [ ] **Step 4: Run `pnpm.cmd typecheck`** — Expected: PASS.
- [ ] **Step 5: Commit** — `feat: wire AuthProvider, AuthPanel, AccountClient, and ReviewsProvider to live ERPNext BFF`.

---

### Task 7: AI / Markdown Routes & Final Full-Project Verification

**Files:**
- Modify: `app/llms.txt/route.ts`
- Modify: `app/llms-full.txt/route.ts`
- Modify: `app/api/markdown/route.ts`

- [ ] **Step 1: Replace static `PRODUCTS` / `getProductBySlug` imports** in all 3 routes with `await getCatalogSafe()`.
- [ ] **Step 2: Audit zero remaining static `PRODUCTS` imports** outside `data/catalog.ts` and `lib/storefront/adapters/mock.ts`:
  Run: `Get-ChildItem -Path 'app','components','lib' -Recurse -File | Select-String -Pattern 'from "@/data/catalog"'`
  Expected: Only type/helper imports (`LocalizedText`, `getLocalized`, `getCategoryBySlug`, `ProductCategorySlug`, `CATEGORIES`) and `mock.ts` / tests.
- [ ] **Step 3: Run full verification:**
  ```powershell
  pnpm.cmd test
  pnpm.cmd typecheck
  pnpm.cmd build
  ```
  Expected: All PASS (0 errors).
- [ ] **Step 4: Commit & push** to `feat/erpnext-integration` so Vercel deploys the preview:
  - Verify `https://smart-sun-power-lac.vercel.app/shop/inverters` shows **only** `Sungrow MG6RL 6kW Single-Phase Hybrid Inverter` (`PKR 180,000`).
  - Verify `https://smart-sun-power-lac.vercel.app/shop/panels` shows empty state (not dummy panels).
  - Verify `/en/contact` creates a `CRM Lead` in ERPNext.
  - Verify `/en/checkout` creates a `CRM Lead` + Draft `Quotation` (`docstatus=0`) in ERPNext.

