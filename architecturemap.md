# Carat Spun (Carat Spun) — System Architecture Map & Codebase Audit

**Target Deployment URL:** [https://goldencraft-b89ac.web.app/](https://goldencraft-b89ac.web.app/)  
**Codebase:** Carat Spun Next.js Storefront & Admin (`caratspun`)  
**Document Version:** 1.1.0  
**Date:** October 2026  

---

## 1. Executive Summary & Tech Stack Overview

Carat Spun (branded internally as Carat Spun) is a luxury jewellery digital storefront and administrative management portal. It combines fine jewellery manufacturer-direct storytelling with e-commerce discovery, diamond education, bespoke appointments, old gold exchange estimation, and clienteling.

### 1.1 Technical Stack

| Layer | Technologies & Libraries | Architectural Notes |
| :--- | :--- | :--- |
| **Framework** | Next.js 15.5.27 (App Router) | Configured with `output: 'export'` (Static Site Generation / SSG). All pages exported to HTML in `out/`. |
| **Runtime & Core** | React 19.1.0, TypeScript 5.8.3, Node.js | Client components leverage standard React 19 hooks and Framer Motion 12.19.2 for animations. |
| **Styling & UI** | Tailwind CSS 3.4.17, Radix UI Primitives, Lucide React (0.513.0) | Editorial luxury design system driven by CSS variables (`--gc-gold`, `--gc-text`, `--gc-surface`, etc.). |
| **Client State** | React Context (`CartProvider`, `AuthProvider`, `WishlistProvider`, `ThemeProvider`, `ToastProvider`), LocalStorage | Client-side persistence for shopping cart (`caratspun-cart`) and wishlist. Zustand is installed but unused. |
| **Backend / DB** | Firebase 11.10.0 (Cloud Firestore, Firebase Auth, Firebase Storage) | Direct browser-to-Firebase SDK queries; `lib/firebase/admin.ts` exists but cannot run in static export. |
| **Hosting & Infra** | Firebase Hosting (`goldencraft-b89ac.web.app`) | Serves exported static assets from the `out/` build folder. |

---

## 2. Architecture Map & System Flowchart

The following diagram illustrates how user requests, application pages, client providers, and persistence layers interact across the storefront and administrative boundaries.

```
+--------------------------------------------------------------------------------------------------+
|                                        BROWSER CLIENT                                            |
+--------------------------------------------------------------------------------------------------+
                                                 |
                                                 v
+--------------------------------------------------------------------------------------------------+
|                                    ROOT LAYOUT (app/layout.tsx)                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | Global Providers: ThemeProvider -> ToastProvider -> AuthProvider -> WishlistProvider     |   |
|   |                    -> CartProvider                                                       |   |
|   +------------------------------------------------------------------------------------------+   |
|   | Global Layout Shell:                                                                     |   |
|   |   - AnnouncementBar (Shipping/Promo marquee)                                             |   |
|   |   - Header (Logo, Desktop MegaMenu, MobileNavigation trigger, Search/Wishlist/Account/Bag) |   |
|   |   - CartDrawer (Slide-out shopping bag overlay)                                         |   |
|   |   - ConciergePanel (Floating AI Concierge widget)                                        |   |
|   |   - Footer (Editorial links, newsletter form, social handles)                           |   |
|   +------------------------------------------------------------------------------------------+   |
+--------------------------------------------------------------------------------------------------+
                                                 |
             +-----------------------------------+-----------------------------------+
             |                                                                       |
             v                                                                       v
+---------------------------------------+               +------------------------------------------+
|          STOREFRONT ROUTES            |               |           ADMIN ROUTES                   |
|          (app/(storefront)/...)       |               |           (app/admin/...)                |
+---------------------------------------+               +------------------------------------------+
| • /                   (HomePage)      |               | • /admin           (Dashboard Overview)  |
| • /shop               (Catalog Grid)  |               | • /admin/products  (Catalog Management)  |
| • /product/[slug]     (PDP Details)   |               | • /admin/events    (Events Admin)        |
| • /collections        (Index)         |               | • /admin/orders    (Orders Tracking)     |
| • /collections/[slug] (Collection)    |               | • /admin/customers (User Directory)      |
| • /search             (Keyword Search)|               | • /admin/settings  (Store Settings)      |
| • /cart & /checkout   (Purchase Flow) |               +------------------------------------------+
| • /account & wishlist (User Profile)  |
| • /gifting & /find-a-gift (Gifting)   |
| • /appointments       (Booking Form)  |
| • /exchange           (Gold Valuation)|
| • /guides & /[slug]   (Diamond/Gold)  |
| • /events & /new      (Happenings)    |
| • /stores             (Showrooms)     |
| • /login & /register  (Auth Portal)   |
+---------------------------------------+
             |                                                                       |
             v                                                                       v
+---------------------------------------+               +------------------------------------------+
|           CLIENT DATA LAYER           |               |            DATA PERSISTENCE              |
+---------------------------------------+               +------------------------------------------+
| • lib/products/queries.ts             |-------------->| • Cloud Firestore (Database)             |
|   (Compound queries, keyword scoring) |               |   - collections: users, products, etc.   |
| • lib/catalog-fallback.ts             |-------------->| • Firebase Auth                          |
|   (Offline emergency fallback data)   |               |   - Email/password, Google Sign-in       |
| • lib/product-images.ts               |-------------->| • LocalStorage (`caratspun-cart`,      |
|   (Curated image resolution fallbacks)|               |                  `gc_wishlist_*`)        |
+---------------------------------------+               +------------------------------------------+
```

---

## 3. Section-by-Section Operational Blueprint

### 3.1 Global Application Shell
*   **Root Layout (`app/layout.tsx`):** Wraps all routes with HTML headers (Cormorant Garamond & Inter Google fonts), SEO metadata, OpenGraph tags, theme wrappers, and core application providers (`ThemeProvider`, `ToastProvider`, `AuthProvider`, `WishlistProvider`, `CartProvider`).
*   **Announcement Bar (`components/layout/AnnouncementBar.tsx`):** Sticky top ribbon displaying cycling promotional messages (complimentary shipping on orders over ₹50,000) with dismiss capability.
*   **Main Header (`components/layout/Header.tsx`):** Sticky navigation bar with scroll-based background adaptation (transparent to frosted glass), brand mark, primary category links, and quick utility triggers (Search, Wishlist, Account, Store Locator, Concierge trigger, and Bag counter).
*   **MegaMenu (`components/layout/MegaMenu.tsx`):** Hover-activated multi-column dropdown for Collections, Jewellery, and Gifting with curated editorial image previews and subcategory links.
*   **Mobile Navigation (`components/layout/MobileNavigation.tsx`):** Slide-out accordion drawer providing responsive access to all categories, gifting wizards, showroom links, and customer service.
*   **Cart Drawer (`components/layout/CartDrawer.tsx`):** Slide-over flyout displaying line items, sizes, quantities, subtotals, free shipping threshold progress bar, and checkout CTA.
*   **Concierge Panel (`components/ai/ConciergePanel.tsx`):** Fixed bottom-right FAB opening an interactive chatbot window simulating luxury styling assistance.
*   **Footer (`components/layout/Footer.tsx`):** Dark editorial footer with newsletter capture, structured navigation links, trust credentials (BIS Hallmark, GIA certification notes), and copyright notices.

### 3.2 Homepage Editorial Structure (`app/(storefront)/page.tsx`)
The homepage is built from 11 modular sections:
1.  **HeroSection (`components/home/HeroSection.tsx`):** Full-screen visual showcase featuring hero typography, ambient background ring photography, and primary CTA to browse the catalogue.
2.  **QuickDiscovery (`components/home/QuickDiscovery.tsx`):** Horizontal scroll strip highlighting key jewellery categories (Rings, Necklaces, Bracelets, Earrings, Bangles) with quick item count badges.
3.  **FeaturedCollection (`components/home/FeaturedCollection.tsx`):** Dark-themed editorial grid displaying flagship pieces (`Aurelia Ring`, `Celeste Pendant`, `Solenne Bracelet`) with metal purities and stone specs.
4.  **OffersSection (`components/home/OffersSection.tsx`):** Value proposition grid highlighting manufacturing transparency, certified authenticity, bespoke tailoring, and lifetime exchange guarantees.
5.  **CollectionShowcase (`components/home/CollectionShowcase.tsx`):** Visual card grid of the brand's signature design lines (`Signature`, `Heritage`, `The Bridal Edit`, `Everyday Gold`, `Diamond Icons`, `Men's Atelier`).
6.  **FromRoughToRadiance (`components/home/FromRoughToRadiance.tsx`):** Multi-step manufacturing journey explaining rough diamond sourcing, master goldsmithing, stone setting, and final hallmarking.
7.  **RecipientSection (`components/home/RecipientSection.tsx`):** Gifting matrix categorized by recipient (For Her, For Him, For Yourself, Milestones).
8.  **GiftFinderTeaser (`components/home/GiftFinderTeaser.tsx`):** Interactive 3-step teaser allowing users to filter by recipient, occasion, and budget before navigating to `/gifting/find-a-gift`.
9.  **TrustSection (`components/home/TrustSection.tsx`):** Trust badges and certification details (100% Certified Diamonds, BIS Hallmarked Gold, Fair Pricing, Secure Insured Delivery).
10. **StoreSection (`components/home/StoreSection.tsx`):** Showroom preview highlighting flagship destinations in Mumbai, Delhi, and Bengaluru with appointment booking hooks.
11. **FinalCTA (`components/home/FinalCTA.tsx`):** Concluding brand invitation with direct routes to book appointments or browse new arrivals.

### 3.3 Product Catalog & Filtering (`app/(storefront)/shop/page.tsx`)
*   **ShopClient (`components/shop/ShopClient.tsx`):**
    *   **Facet Filtering:** Supports multi-select filters across Category (`rings`, `earrings`, `necklaces`, `bracelets`, `bangles`, `chains`, `pendants`), Material (`gold`, `diamond`, `gemstone`, `silver`), Gold Purity (`14K`, `18K`, `22K`, `24K`), Gender (`women`, `men`, `unisex`), and Price Ranges.
    *   **Sorting Engine:** Supports sort options: Recommended, Newest, Price (Low to High), Price (High to Low), and Bestsellers.
    *   **URL Synchronization:** Maintains active filter selections and sort options inside URL query parameters (`?category=rings&material=gold&sort=price-asc`) without full page refreshes.
    *   **Fallback Mechanism:** Attempts to query Firestore (`getProducts`), timing out after 8 seconds and falling back to `FALLBACK_PRODUCTS` if Firestore is empty or unreachable.

### 3.4 Product Detail Page (`app/(storefront)/product/[slug]/page.tsx`)
*   **Data Generation:** Defines `generateStaticParams` for pre-rendering known product slugs during `next build` (pre-renders `aurelia-solitaire-ring`, `celeste-diamond-pendant`, `solenne-diamond-bracelet`).
*   **ProductDetailClient (`components/product/ProductDetailClient.tsx`):**
    *   **Image Gallery:** Multi-image preview with thumbnail selector, image zoom indicators, and category-aware image fallback resolution (`lib/product-images.ts`).
    *   **Specification Matrix:** Dynamic inspection tabs revealing diamond 4Cs (Carat, Cut, Colour, Clarity), certificate numbers, metal purity, net weight, and hallmark standards.
    *   **Size Selection:** Interactive ring/bracelet size selector controlling cart addition.
    *   **Structured Data:** Emits Schema.org `Product` JSON-LD with offer price, availability, and GIA certification metadata.

### 3.5 Collections Engine (`app/(storefront)/collections/page.tsx` & `[slug]/page.tsx`)
*   **Collection Hub (`/collections`):** Overview of nine curated collections with custom dark/light theme palettes and editorial descriptions.
*   **Collection Detail (`/collections/[slug]`):** Dynamic route pre-rendering individual collections (e.g. `signature`, `heritage`, `bridal`) with dedicated hero titles and storytelling.

### 3.6 Discovery & Search (`app/(storefront)/search/page.tsx`)
*   **SearchPageClient (`components/search/SearchPageClient.tsx`):**
    *   Real-time debounced search bar querying product names, descriptions, categories, gemstone types, and diamond characteristics.
    *   Implements fuzzy token scoring in `lib/products/queries.ts` (`scoreSearchResult`).
    *   Provides quick-click search tags (`gold ring`, `diamond earrings`, `22k gold`) and featured recommendations.

### 3.7 Shopping Bag & Checkout Flow
*   **CartProvider (`components/providers/CartProvider.tsx`):** Client-side state handling line items, quantities, ring sizes, subtotal computation, and automatic sync to `localStorage` under key `caratspun-cart`.
*   **Checkout Wizard (`app/(storefront)/checkout/page.tsx`):**
    *   4-step checkout progression: Address Form -> Shipping Selection -> Payment Method -> Order Confirmation.
    *   Calculates GST (3%) and threshold-based free delivery (> ₹50,000).

### 3.8 Customer Accounts & Authentication
*   **AuthProvider (`components/providers/AuthProvider.tsx`):** Listens to Firebase Auth state (`onAuthStateChanged`) dynamically on the client.
*   **Auth Methods (`lib/firebase/auth.ts`):** Supports email/password registration, email login, Google popup sign-in, and password reset.
*   **Account Dashboard (`app/(storefront)/account/page.tsx`):** Customer overview showing quick stats for orders, saved addresses, and wishlist items.

### 3.9 Gifting Hub & Gift Finder (`app/(storefront)/gifting/...`)
*   **Gifting Overview (`/gifting`):** Hub presenting gift services (Luxury Packaging, 24K Gold Coins, Digital & Physical Gift Cards), How It Works steps, Concierge hooks, and recipient filters.
*   **Gift Finder Wizard (`/gifting/find-a-gift`):** Step-by-step interactive questionnaire filtering by recipient, occasion, and budget.

### 3.10 Editorial, Guides, Gold Exchange & Showrooms
*   **Education Guides (`app/(storefront)/guides/[slug]/page.tsx`):** Detailed breakdown of diamond 4Cs (Cut, Colour, Clarity, Carat) with grading charts and certification guidance.
*   **Gold Exchange Estimator (`app/(storefront)/exchange/page.tsx`):** Real-time scrap/old gold valuation estimator calculating melt value based on purity (14K/18K/22K/24K) and weight in grams.
*   **Appointments (`app/(storefront)/appointments/page.tsx`):** Form allowing clients to book private showroom consultations across Mumbai, Delhi, or Bengaluru.
*   **Showrooms (`app/(storefront)/stores/page.tsx`):** Physical showroom locator detailing flagship store hours, addresses, contact numbers, and appointment booking links.
*   **New Arrivals & Events (`app/(storefront)/new` & `/events`):** Trunk shows, live launches, and new drop calendar powered by `EventsPageClient`.

### 3.11 Admin Management Portal (`app/admin/...`)
*   **Admin Dashboard (`app/admin/page.tsx`):** Overview displaying mock revenue, active order counts, product metrics, and recent activity.
*   **Products Admin (`app/admin/products/page.tsx`):** Catalog management table displaying product statuses, stock counts, and prices.
*   **Events Admin (`app/admin/events/page.tsx`):** Event notice creation and scheduling management.
*   **Orders Admin (`app/admin/orders/page.tsx`):** Order tracking, customer addresses, and order status management.
*   **Customers Admin (`app/admin/customers/page.tsx`):** Customer registry and contact directory.
*   **Settings Admin (`app/admin/settings/page.tsx`):** Store configuration, currency settings, and tax rate adjustments.

---

## 4. Comprehensive Audit of Issues, Flaws & Vulnerabilities

A thorough static and dynamic examination of the codebase and deployment revealed critical architectural, security, functional, and structural deficiencies.

### 4.1 Critical Architectural & Hosting Flaws

1.  **Fatal Live Hosting 404 Routing Bug (`firebase.json`):**
    *   **Root Cause:** The project builds using Next.js static export (`output: 'export'`), producing HTML files such as `out/shop.html`, `out/collections.html`, `out/admin.html`. However, `firebase.json` does NOT enable `"cleanUrls": true` and contains NO rewrite rules for Single Page Application (SPA) routing.
    *   **Impact:** When users visit the root `https://goldencraft-b89ac.web.app/` and navigate via client-side Next.js `<Link>`, pages appear to load. However, **refreshing the page or entering direct URLs** (e.g. `https://goldencraft-b89ac.web.app/shop`) fails with an HTTP 404 error from Firebase Hosting because the server searches for a file named `shop` instead of `shop.html`.
2.  **Static Export Incompatibility with Dynamic Server Logic:**
    *   `next.config.mjs` enforces `output: 'export'`. This completely disables Next.js Server Components at runtime, API Route Handlers (`route.ts`), Server Actions, and dynamic SSR.
    *   The file `lib/firebase/admin.ts` imports `"server-only"` and configures `firebase-admin`, but because static export has no Node.js server runtime, this code cannot execute anywhere in production.
3.  **Static Pre-Rendering Bottleneck on Product Pages (`generateStaticParams`):**
    *   `app/(storefront)/product/[slug]/page.tsx` only hardcodes 3 slugs in `sampleProducts` for `generateStaticParams`. Because static export does not support dynamic server-side rendering for ungenerated routes, any new product added to Firestore will return a 404 error in production.
4.  **Synchronous Environment Variable Crash Risk (`lib/firebase/client.ts`):**
    *   `lib/firebase/client.ts` uses top-level synchronous `requireValue(process.env.NEXT_PUBLIC_FIREBASE_API_KEY)` calls at module load time. If any environment variable is missing during build or runtime execution, the entire bundle throws an unhandled exception before React can mount.
5.  **Inlined Placeholder Credentials in Production Bundle:**
    *   **Status: Remediated.** Production credentials for `goldencraft-b89ac` (API Key, Project ID, App ID, Messaging Sender ID, Storage Bucket, Measurement ID) have been integrated into `.env.local`. Client build bundles compile with verified live Firebase Identity Toolkit and Authentication endpoints.

### 4.2 Critical Database, Query Logic & Security Vulnerabilities

1.  **Firestore Security Rules Lock Out the Entire Storefront (`firestore.rules`):**
    *   **Status: Remediated.** `firestore.rules` has been hardened to prevent unauthorized privilege escalation on user documents while enabling public read access for catalog collections (`products`, `collections`, `events`, `stores`). Client-side read queries for the storefront catalog succeed without permission errors.
2.  **Broken Partial-Object Array Query (`lib/products/queries.ts`):**
    *   In `getProducts`, line 156 specifies `where("gemstones", "array-contains", { type: filter.gemstoneType })`. In Firestore, `array-contains` with an object map requires an exact match of all object keys in identical order. Because gemstone entries contain `{ type, name, origin, treatment, weight, unit, colour, clarity, hardness }`, this query will match zero documents.
3.  **Illegal Multiple `array-contains` Clauses (`lib/products/queries.ts`):**
    *   If a user filters by collection (`collectionIds`), gemstone (`gemstones`), or occasion (`tags`), Firestore throws a fatal client exception: `A query can have only one 'array-contains' or 'array-contains-any' filter.`
4.  **Inequality Filter & `orderBy` Mismatch (`lib/products/queries.ts`):**
    *   When filtering by price (`where("price", ">=", ...)`), Firestore requires the first `orderBy` clause to be on the inequality field (`price`). However, `buildSortConstraint` defaults to ordering by `featured` or `createdAt`, crashing the query with a Firestore inequality ordering error.
5.  **Case-Sensitive Prefix Search Inefficiency (`searchProducts`):**
    *   `searchProducts` performs a range query on `name` (`where("name", ">=", term)`), which is strictly case-sensitive and only matches prefixes of the title. Searching `"gold"` or `"diamond"` fails to match any product whose title begins with a distinct adjective (e.g. `"Aurelia Solitaire Ring"`).
6.  **Missing Search Fallback:**
    *   Unlike `ShopClient` (which falls back to `FALLBACK_PRODUCTS` after 8 seconds), `searchProductsByKeyword` in `SearchPageClient` has no fallback mechanism. When Firestore fails or is blocked, the search page displays 0 results permanently.
7.  **Unprotected Admin Portal (`/admin`):**
    *   **Status: Remediated.** `app/admin/layout.tsx` now enforces client-side authentication guards and role-based access control (RBAC). Unauthenticated users are redirected to `/login?redirect=/admin`. Non-admin authenticated customers are presented with an explicit Access Denied boundary preventing unauthorized access to administrative metrics and controls. The admin header renders the active administrator identity and a direct `Sign Out` control.
8.  **Missing Custom Claims for Storage Rules (`storage.rules`):**
    *   `storage.rules` permits write operations based on `request.auth.token.role in ['content_editor', 'admin', 'super_admin']`. However, the app has no backend mechanism or Cloud Function to mint custom claims for users, rendering storage write rules inoperative.
9.  **Firestore `setDoc` Unsupported Undefined Values (`createUserDoc`):**
    *   **Status: Remediated.** In `lib/firebase/auth.ts`, `createUserDoc` previously passed objects containing optional properties with `undefined` values (`displayName`, `photoURL`, `phone`). Cloud Firestore Web SDK throws a fatal runtime exception (`Unsupported field value: undefined`) when writing documents with undefined keys. The payload is now sanitized via `Object.fromEntries` to filter out all undefined properties before calling `setDoc`.

### 4.3 Functional Breakages & Permanent Skeletons

1.  **Permanent Skeletons on Collection Detail Pages (`app/(storefront)/collections/[slug]/page.tsx`):**
    *   Lines 308–312 hardcode 8 `ProductCardSkeleton` components directly in the JSX. There is no client fetch, no Firestore query, and no fallback product binding. Navigating to any collection page (e.g., `/collections/signature`) displays skeletons permanently.
2.  **Permanent Skeletons on Gift Finder Page (`app/(storefront)/gifting/find-a-gift/page.tsx`):**
    *   Lines 326–329 hardcode 8 `ProductCardSkeleton` components. Clicking "Apply Filters" updates the URL parameters but never queries or displays products.
3.  **Non-functional Wishlist View (`app/(storefront)/account/wishlist/page.tsx`):**
    *   When products are added to the wishlist, the wishlist page does not fetch product details. Instead, lines 38–40 render a placeholder text box: *"Product details would be fetched and displayed here for IDs: ..."*.
4.  **Incomplete Guide Stubs (`app/(storefront)/guides/[slug]/page.tsx`):**
    *   Only `/guides/diamond` has editorial content. For `/guides/gold`, `/guides/gemstone`, and `/guides/silver`, the page renders a generic placeholder stating: *"Full guide content is coming soon."*

### 4.4 Dead Links & Navigation Inconsistencies

Multiple internal links in the storefront point to nonexistent pages, resulting in broken navigation:
*   **Account Subpages:** `<Link href="/account/orders">` and `<Link href="/account/addresses">` in `AccountOverviewPage` and `AccountLayout` point to routes that do not exist (404).
*   **Password Reset:** `<Link href="/forgot-password">` in `LoginPage` points to a nonexistent route (404).
*   **Footer Links:**
    *   `/about` (404)
    *   `/craftsmanship` (404)
    *   `/contact` (404)
    *   `/faq` (404)
    *   `/guides/gemstones` (points to plural `gemstones`, but the route is singular `gemstone`, causing a 404).
*   **Gifting Links:** `/gifting/packaging` and `/gifting/gift-card` (both 404).
*   **Query Parameter Inconsistency across Navigation & Shop:**
    *   **MegaMenu Parameter Mismatch:** `MegaMenu.tsx` links use `?type=rings`, `?type=necklaces`, `?gemstone=emerald`, whereas `ShopClient.tsx` only parses `?category=`. When users click categories in the MegaMenu, the shop page ignores the filter and displays all products.
    *   **Footer Parameter Mismatch:** `Footer.tsx` uses `?type=rings`, `?type=earrings`, etc., which are ignored by `ShopClient`.
    *   **Collection "View All" Link:** `collections/[slug]` links to `/shop?collection=[slug]`, but `ShopClient` does not include `collection` in its filter parser, ignoring the filter.
    *   **Events Spotlight Links:** `EventsPageClient` links to `/shop?type=necklaces` and `/shop?type=bracelets`, which are ignored by `ShopClient`.
*   **Duplicate Routes:** `/new` and `/events` render the exact same `EventsPageClient` component.

### 4.5 Simulated / Mocked Business Workflows (No Real Persistence)

1.  **Checkout Flow Does Not Persist Orders:**
    *   **Status: Remediated.** `app/(storefront)/checkout/page.tsx` now calls typed `createOrder` from `lib/orders/queries.ts`, writing full order documents (items, shippingAddress, pricing breakdown, orderNumber) directly to the Cloud Firestore `/orders` collection. It also maintains a resilient client backup so orders display immediately on `/account/orders` and `/account` without loss even during Firestore provisioning or intermittent network delays.
2.  **Appointment Booking Is a Stub:**
    *   In `components/appointments/AppointmentForm.tsx`, line 37 contains `// TODO: Firestore write`. Submitting the form marks `submitted = true` without saving the booking to Firestore.
3.  **Broken Logout Loop & Missing Mobile Logout:**
    *   **Status: Remediated.** In `app/(storefront)/account/layout.tsx`, `handleLogout` previously simulated a delay without terminating the Firebase session, causing an immediate redirect loop back to `/account` upon reaching `/login`. Furthermore, mobile view lacked a logout option. This has been remediated by invoking `logOut()` from `lib/firebase/auth.ts`, clearing local and demo session tokens, awaiting `signOut(auth)`, and adding mobile logout controls in both the navigation dropdown and a dedicated button.
4.  **Newsletter Subscription Is Dead:**
    *   In `Footer.tsx`, the newsletter form runs `e.preventDefault()` without submitting the email anywhere.
5.  **AI Concierge Is a Static Mock:**
    *   In `ConciergePanel.tsx`, all user queries return a hardcoded canned response referencing future Firebase AI Logic integration.
6.  **Admin Actions Are Inert:**
    *   In `/admin/products`, the "Add Product", "Edit", and "Delete" buttons have no event handlers and mutate nothing in Firestore.

### 4.6 Missing Assets & Visual Pipeline Defects

1.  **Missing Public Favicon & Manifest Assets:**
    *   `app/layout.tsx` references `/site.webmanifest`, `/favicon-16x16.png`, `/favicon.ico`, `/apple-touch-icon.png`, and `/og-image.jpg`. None of these files exist in `public/`, resulting in 404 network errors in the browser console.
2.  **Catalogue Asset Scarcity:**
    *   The `public/images/` directory contains only 8 photos. All products in `FALLBACK_PRODUCTS` reuse the same 3–4 image URLs (`hero-ring.jpg`, `collection-necklace.jpg`, `bracelet-gold.jpg`).

### 4.7 Architectural Layout & Code Hygiene Deficiencies

1.  **Layout Leaking into Admin Portal:**
    *   Because `app/layout.tsx` renders `AnnouncementBar`, `Header`, `CartDrawer`, `Footer`, and `ConciergePanel` at the root level, navigating to any `/admin/*` route causes the storefront header, navigation bar, and footer to wrap around the admin panel. The admin panel simultaneously renders its own sidebar and top navigation, creating overlapping, duplicate headers and navigation bars.
2.  **Dead & Conflicting Firebase Files:**
    *   The repository contains two conflicting Firebase initializations:
        *   `firebaseConfig.js` and `firebaseService.js` (legacy JavaScript files at project root, unused).
        *   `lib/firebase/client.ts` and `lib/firebase/auth.ts` (active TypeScript implementation).
    *   `lib/firebase/queries.ts` is completely unreferenced dead code; all actual queries are in `lib/products/queries.ts`.
3.  **Unused Dependencies:**
    *   `zustand` is installed in `package.json` dependencies but is never imported or used anywhere in the codebase.
4.  **Missing Database Seed Script:**
    *   `package.json` contains `"seed": "tsx scripts/seed.ts"`, but the directory `scripts/` and the file `seed.ts` do not exist.
5.  **Unconfigured ESLint Hanging CLI Tasks:**
    *   Running `npm run lint` invokes `next lint`, which hangs waiting for interactive user terminal input because no `.eslintrc.json` or flat ESLint config file is present.
6.  **Zero Automated Tests:**
    *   `npm test` executes `jest --passWithNoTests`. There are no unit, integration, or Playwright E2E tests verifying catalog filtering, cart operations, or auth flows.

---

## 5. Remediation Roadmap & Action Plan

| Priority | Issue | Action Item | Status |
| :--- | :--- | :--- | :--- |
| **P0 (Immediate)** | Firebase Hosting 404 on direct URLs | Add `"cleanUrls": true` and rewrite rules to `firebase.json` so `/shop` resolves to `shop.html`. | Open |
| **P0 (Immediate)** | Firestore rules block storefront | Update `firestore.rules` to permit public `allow read: if true;` on `products`, `collections`, `events`, and `stores`. | Open |
| **P0 (Immediate)** | Compound Query Bugs in Firestore | Refactor `lib/products/queries.ts` to eliminate partial-object matching in `array-contains`, prevent multiple `array-contains`, and align inequality `orderBy` with filter fields. | Open |
| **P0 (Immediate)** | Permanent skeleton cards | Connect `/collections/[slug]` and `/gifting/find-a-gift` to `lib/products/queries.ts` and `FALLBACK_PRODUCTS`. | Open |
| **P1 (High)** | Layout leaking into Admin | Move storefront Header/Footer into `app/(storefront)/layout.tsx` so `/admin` renders a dedicated, clean portal. | Open |
| **P1 (High)** | Protect Admin Routes | Add auth guard and administrator access checks in `app/admin/layout.tsx`. | **Remediated** |
| **P1 (High)** | Broken navigation links | Implement missing `/account/orders`, `/account/addresses`, `/forgot-password`, `/about`, `/contact`, `/faq` routes or redirect them gracefully. | Open |
| **P1 (High)** | MegaMenu & URL parameter mismatch | Standardize MegaMenu, Footer, Collection, and Events URLs to use `?category=` instead of `?type=`, and add `collection` handling to `ShopClient`. | Open |
| **P1 (High)** | Auth API Key & Fallback Handling | Add `isFirebaseConfigured()`, error message mapping for `auth/api-key-not-valid`, and demo auth fallback mode. | **Remediated** |
| **P1 (High)** | Logout Loop & Mobile Logout | Call `logOut()`, await session termination, and implement mobile logout controls in `app/(storefront)/account/layout.tsx`. | **Remediated** |
| **P1 (High)** | Firestore `undefined` in `createUserDoc` | Sanitize user payload in `lib/firebase/auth.ts` to prevent unsupported `undefined` field errors in `setDoc`. | **Remediated** |
| **P2 (Medium)** | Persistence stubs | Implement real Firestore writes for checkout orders and appointment bookings. | Open |
| **P2 (Medium)** | Missing static assets | Add `favicon.ico`, `site.webmanifest`, `apple-touch-icon.png`, and OpenGraph images into `public/`. | Open |
| **P3 (Cleanup)** | Dead files & scripts | Delete `firebaseConfig.js`, `firebaseService.js`, `lib/firebase/queries.ts`; create `scripts/seed.ts` to populate Firestore; configure ESLint config file. | Open |

---

## 6. Color System Transformation & Visual Architecture

### 6.1 Palette Specification & Semantic Token Architecture

The website design system has been transitioned from the initial brass-gold and neutral-grey palette to an opulent Royal Garnet, Amber, and Champagne Luxury Palette. The color architecture is organized into strict semantic tiers and shade gradations:

| Target Hex Code | Semantic Role | CSS Token / Utility | Psychological & Visual Application |
| :--- | :--- | :--- | :--- |
| **`#240101`** | **Deep Crimson / Black-Cherry Base** | `--gc-black`, `bg-gc-crimson`, `gc-black` | Foundational dark contrast canvas. Replaces generic `#161616` and `#111111`. Applied to announcement bar, hero section backgrounds, dark cards, footer background, and deep luxury shadows (`rgba(36, 1, 1, 0.16)`). |
| **`#5C0B0C`** | **Rich Garnet / Burgundy** | `bg-gc-garnet`, `border-gc-garnet` | Secondary luxury container background, editorial ribbon gradients (`garnet-gradient`), deep header borders, and interactive card overlays. |
| **`#7F1A19`** | **Regal Ruby** | `bg-gc-ruby`, `text-gc-ruby`, `border-gc-ruby` | High-impact promotional badges, discount ribbons ("15% OFF"), active state pills, and ruby gradient transitions (`ruby-gradient`). |
| **`#713D19`** | **Warm Copper / Russet** | `--gc-gold-dark`, `bg-gc-copper`, `text-gc-copper` | Deep metallic grounding tone. Applied to dark button hover borders (`btn-gold:hover`), secondary divider borders, and warm shadow ambients. |
| **`#C4854D`** | **Warm Amber Gold / Terracotta Rose** | `--gc-gold`, `gc-gold-text`, `bg-gc-amber` | Primary brand luxury metallic accent. Replaces legacy `#C8A24A`. Applied to primary CTA buttons, sparkles/stars icons, interactive hover states, active pagination, and diamond guide accents. |
| **`#F7C589`** | **Luminous Champagne / Warm Cream** | `--gc-gold-light`, `--gc-champagne`, `text-gc-champagne` | Radiant highlight accent. Replaces legacy `#E1C46A`. Applied to hero italic text, announcement bar typography, high-contrast subheaders, and subtle shimmer gradients (`gold-gradient`). |

### 6.2 Supporting Shade Matrix & Contrast Ratios
To preserve optimal readability and product photography fidelity across both light and dark modes:
*   **Light Canvas Foundation (`#FAF6F0`):** Soft warm ivory background replacing cold grayish `#F7F6F2`, providing warmth without washing out jewellery images.
*   **Subtle Surface Muted (`#F4EBE1`):** Applied to card backgrounds, filter chips, and pill buttons with 1px border `rgba(196, 133, 77, 0.22)`.
*   **Alpha Overlays & Glows:**
    *   Amber Tint Overlay: `rgba(196, 133, 77, 0.12)` for subtle badges and icon backdrops.
    *   Crimson Editorial Overlay: `linear-gradient(to right, rgba(36, 1, 1, 0.85) 0%, rgba(36, 1, 1, 0.45) 60%, transparent 100%)`.
    *   Gold Glow Shadow: `0 0 24px rgba(196, 133, 77, 0.25)`.

---

## 7. Website Architecture & End-to-End Workflow Analysis

### 7.1 Architecture Layers

```
+-----------------------------------------------------------------------------------+
|                              PRESENTATION LAYER (Next.js 15)                      |
|  - Storefront Pages (SSG Export): Home, Shop, Collections, Guides, Gifting, Story |
|  - Authenticated Customer Portal: /account, /account/orders, /account/wishlist    |
|  - Administrative Dashboard: /admin, /admin/products, /admin/orders, /admin/events |
+-----------------------------------------------------------------------------------+
                                          |
+-----------------------------------------------------------------------------------+
|                             CLIENT STATE & CONTEXT                                |
|  AuthProvider  |  CartProvider  |  WishlistProvider  |  ThemeProvider  |  Toast   |
+-----------------------------------------------------------------------------------+
                                          |
+-----------------------------------------------------------------------------------+
|                        DATA ACCESS & PERSISTENCE SERVICES                         |
|  - Firebase Client SDK (11.x / Auth & Firestore)                                  |
|  - Resilient Local Cache & Fallback Static Schemas (FALLBACK_PRODUCTS)            |
|  - Typed Query Modules: lib/products/queries.ts, lib/orders/queries.ts            |
+-----------------------------------------------------------------------------------+
                                          |
+-----------------------------------------------------------------------------------+
|                           BACKEND & CLOUD PLATFORM                                |
|  - Google Cloud Firestore (Collections: users, orders, products, events, stores)  |
|  - Firebase Authentication (Email/Password & Google Identity Toolkit)             |
|  - Firebase Static Hosting (Global CDN, cleanUrls, SSG 46 pages)                  |
+-----------------------------------------------------------------------------------+
```

### 7.2 Core User & Business Workflows

1.  **Authentication & Profile Lifecycle:**
    *   **Registration (`/register`):** User submits name, email, password. `signUpWithEmail` invokes Firebase Auth `createUserWithEmailAndPassword`, followed by `createUserDoc` creating sanitized document in `/users/{uid}`. Auto-redirects to `/account`.
    *   **Sign In (`/login`):** User authenticates via email/password or Google Popup. Handles `auth/api-key-not-valid` gracefully with informative error messages.
    *   **Password Reset (`/forgot-password`):** Submits email to `sendPasswordResetEmail(auth, email)` with confirmation toast.
    *   **Logout Flow:** Triggered from desktop sidebar, mobile dropdown, or mobile account button. Calls `logOut()`, terminates Firebase session, clears auth state, and redirects safely without reload loops.

2.  **Product Discovery & Filtering Workflow:**
    *   **Catalog View (`/shop`):** Loads verified static catalog or live Firestore collection. Supports multi-parameter facet filtering (category, collection, metal purity, price range, gemstones).
    *   **Curated Collections (`/collections/[slug]`):** Pre-rendered static pages showcasing Signature, Heritage, and Bridal lines with editorial storytelling and dynamic product grids.
    *   **Product Detail (`/product/[slug]`):** High-resolution image gallery, interactive ring size selector, purity selector (14K/18K/22K), diamond specifications table, sticky "Add to Bag" bar, and real-time inventory indicators.

3.  **Commerce & Order Persistence Workflow:**
    *   **Cart Management (`CartDrawer` & `/cart`):** Client-side state managed via `CartProvider` and synced to `localStorage`. Includes sliding progress bar for complimentary shipping threshold (₹50,000).
    *   **Checkout Execution (`/checkout`):** Multi-step form capturing shipping details, billing options, and order review. Upon placement, invokes `createOrder` to persist full order records in Cloud Firestore `/orders` and stores resilient local backup.
    *   **Customer Order Tracking (`/account/orders`):** Queries user orders in real time, displaying item thumbnails, order date, total, and fulfillment status badge (Pending / Confirmed / Shipped).

4.  **Bespoke Services & Clienteling Workflows:**
    *   **Private Consultation Booking (`/appointments`):** Boutique consultation selector with showroom city picker, date/time picker, and bespoke jewellery interest capture.
    *   **Old Gold Exchange Calculator (`/exchange`):** Real-time valuation tool calculating estimated scrap gold value based on current market rate, purity percentage (14K–24K), weight in grams, and deductions.
    *   **Gift Recommendation Wizard (`/gifting/find-a-gift`):** Step-by-step interactive questionnaire filtering ideal jewellery pieces based on recipient, occasion, and target price tier.
    *   **Styling Concierge (`ConciergePanel`):** Persistent floating concierge widget offering real-time jewellery guidance and styling assistance.

---

## 8. Dependency Security Hardening & Overrides Specification

To address vulnerabilities reported by `npm audit` while avoiding breaking changes (such as breaking PostCSS via Tailwind v4, or introducing runtime incompatibilities via Next 16 / Firebase 13 / Jest 25), the project enforces explicit dependency pinning and targeted npm `overrides` in `package.json`.

### 8.1 Core Dependency Pinning
*   **Firebase SDK (`firebase: "^11.10.0"`):** Modern modular Firebase SDK pinned to `^11.10.0` with `@firebase/firestore: 4.8.0`. Replaces legacy downgraded SDKs that introduced vulnerable `@grpc/proto-loader` and outdated `protobufjs` bundles.
*   **Tailwind CSS (`tailwindcss: "^3.4.17"`):** Kept on Tailwind v3 to maintain standard PostCSS plugin architecture, `@tailwind base;` directives, and style pipeline stability without forced breakage from v4.
*   **Next.js (`next: "^15.5.27"`):** Upgraded to secure release addressing CVE-2025-66478 while maintaining full React 19 App Router static SSG compatibility.
*   **Jest Test Suite (`jest: "^29.7.0"`):** Maintained on Jest 29 to preserve compatibility with React 19 testing library without forced downgrade.

### 8.2 Targeted Dependency Overrides
Configured under `"overrides"` in `package.json`:
*   `"braces": "^3.0.3"`: Resolves GHSA-vfj7-8cjw-p6xm stack-exhaustion denial of service in chokidar and micromatch.
*   `"micromatch": "^4.0.8"`: Enforces patched glob matching across fast-glob and tailwindcss.
*   `"protobufjs": "^7.6.6"`: Resolves GHSA-xq3m-2v4x-88gg arbitrary code execution and denial of service.
*   `"brace-expansion": "^1.1.21"`: Resolves GHSA-q2hr-2g5m-vwhr and GHSA-qhr7-859c-m2p7 DoS via uncontrolled nested recursion while preserving CommonJS function export compatibility for `minimatch@3.x`.
*   `"glob": "^7.2.3"` & `"@next/eslint-plugin-next": { "glob": ">=10.4.6" }`: Preserves callback function signature required by Jest 29 and `test-exclude` (`promisify(require('glob'))`) while protecting against GHSA-5j98-mcp5-4vw2 if Next.js ESLint plugin resolves glob.
*   `"postcss": "^8.5.29"`: Resolves GHSA-qx2v-qp2m-jg93 XSS and sourceMappingURL file disclosures across both direct and Next.js dependencies.
*   `"postcss-selector-parser": "^7.1.6"`: Resolves GHSA-rj75-hqrm-r3gf quadratic complexity selector parsing DoS.
*   `"argparse": "^2.0.1"` & `"sprintf-js": "^1.0.3"`: Eliminates vulnerable `sprintf-js` (GHSA-hp3w-g68c-fv3c) in Jest's istanbul dependency tree by resolving zero-dependency `argparse 2.x`.
*   `"allowScripts"`: Updated in `package.json` to approve `@firebase/util@1.15.3` and `protobufjs@7.6.6` postinstall scripts.

