# Fôlego — headless e-commerce on Shopify

A production-grade storefront for a fictional running and wellness apparel brand, built to show what a modern headless store looks like end to end: catalog, cart, checkout, shipping rules and a complete customer account area.

**Live:** [folego.studiosaimiri.com](https://folego.studiosaimiri.com) · **Built by:** [Yuri Loureiro](https://studiosaimiri.com), Studio Saimiri

> This is a portfolio project. The store is fictional, payments run in test mode, nothing is shipped and product images are AI-generated.

## Why this project exists

Most store templates look alike and treat performance, security and accessibility as an afterthought. Fôlego is the opposite exercise: a distinctive editorial design on top of a real commerce backend, with measurable quality targets from day one.

## Results

Measured with PageSpeed Insights on production (4 Dec 2026):

|                | Mobile  | Desktop |
| -------------- | ------- | ------- |
| Performance    | **95**  | **99**  |
| Accessibility  | **100** | **100** |
| Best practices | **100** | **100** |
| SEO            | **100** | **100** |

Cumulative Layout Shift is 0 on both. Mobile LCP is 2.7 s on the simulated slow-4G profile (0.5 s on desktop): close to the 2.5 s target, and a known next step rather than a hidden number. `npm audit` reports 0 vulnerabilities.

## Features

**Storefront**

- Product catalog, collections, search and product pages with image galleries
- Cart drawer built on the native `<dialog>` element, with quantity limits validated on the server
- Free-shipping progress bar (free above R$ 399) backed by a real conditional shipping rate in Shopify
- Shopify-hosted checkout, BRL pricing, Brazilian shipping zone

**Customer account area** (Shopify Customer Account API)

- Sign in with a one-time e-mail code or with Google, through OAuth 2.0 authorization code flow
- Account overview, order history and order detail
- Address book: create, edit, delete and set a default address, with Brazilian validation (CEP, state, E.164 phone)
- Profile editing and sign out that also ends the session at Shopify

**Content and legal**

- Brand, help, privacy and terms pages

## Tech stack

- **Next.js 16** (App Router, Cache Components) and **React 19**
- **TypeScript** and **Tailwind CSS v4**
- **Shopify Storefront API** (catalog and cart) and **Customer Account API** (accounts, orders, addresses)
- Deployed on **Vercel**

## Technical decisions worth reading

- **Headless on purpose.** Shopify handles catalog, checkout, payments and customers; the front end is free to be fast and fully custom.
- **Tokens never reach the browser.** Access, refresh and ID tokens live in `httpOnly`, `Secure`, `SameSite=Lax` cookies. Every page and server action checks the session itself instead of trusting a layout. Customer data is fetched with `no-store`.
- **Login hardening.** `state` and `nonce` are generated and verified, the redirect target is restricted to internal paths, and the confidential client secret stays on the server.
- **Static shell, dynamic data.** With Cache Components, pages ship a cached static shell while personal data streams in per request inside `Suspense`. The header shows a plain "Account" link for everyone so it never needs to read a cookie. Verified: the cached shell of `/account` contains no personal data, and it is `noindex`.
- **Honest trade-offs.** Sign out is a GET link (it avoids a CSP `form-action` problem; the worst case is a forced sign-out). The CSP allows `'unsafe-inline'` scripts because that is what Next needs without a nonce setup. The experimental `inlineCss` option was evaluated and left off.
- **Performance budget.** One hero image with `fetchpriority="high"` and art direction per screen, few fonts, CSS-first motion, and the heavy effects kept off the mobile path.

## Security

Content-Security-Policy, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, Referrer-Policy and Permissions-Policy are set at the edge. Secrets live in environment variables and are never committed. Server-side validation on every form, with Next's built-in origin checks on server actions.

## Getting started

Requirements: Node.js 20+ and a Shopify store with the Storefront API and Customer Account API configured.

```bash
git clone https://github.com/yuriiloureiro/folego.git
cd folego
npm install
cp .env.example .env.local   # fill in the values, see .env.example
npm run dev
```

Quality checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Note: Shopify only accepts HTTPS callback URLs for the Customer Account API, so login cannot be tested on plain `localhost`. Use a deployed preview or a tunnel such as ngrok.

## Project structure

```
src/
  app/            routes: shop, collections, product, search, account, legal
  components/     cart, layout, sections, ui
  lib/
    shopify/      Storefront API client and queries
    customer/     OAuth flow, session cookies, Customer Account API client
```

## About

Built by **Yuri Loureiro**, a freelance web developer based in Rio de Janeiro working with Next.js, React, Shopify and UX/UI design.

- Studio: [studiosaimiri.com](https://studiosaimiri.com)
- GitHub: [@yuriiloureiro](https://github.com/yuriiloureiro)

## License

Source is public for portfolio and review purposes. All rights reserved; please ask before reusing the design or code.
