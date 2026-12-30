# NEW — full-stack fashion store

[![CI](https://github.com/adrianasofiaespinoza/NEW/actions/workflows/ci.yml/badge.svg)](https://github.com/adrianasofiaespinoza/NEW/actions/workflows/ci.yml)

An e-commerce store built with Next.js and PostgreSQL: catalog with stock per size, accounts with secure sessions, favorites saved to the database, and a checkout whose prices and stock are checked on the server.

**Live demo:** https://new-smoky-omega.vercel.app/

> NEW is a practice project. The brand and its products are fictional, product photos are generated images, and the editorial photos on the home page come from Unsplash. **Payment is simulated:** no card data is requested and nothing is charged; placing an order saves it and updates the stock.

![Home page](docs/home.webp)

| Product page (sold-out sizes are disabled) | Checkout |
| --- | --- |
| ![Product page](docs/product.webp) | ![Checkout](docs/checkout.webp) |

![Account with real order history](docs/account.webp)

## Features

- **Catalog from PostgreSQL**: products, prices and stock per size are read from the database; sold-out sizes are shown and disabled.
- **Accounts**: sign up and log in with passwords hashed with bcrypt; the session is a signed JWT in an `httpOnly`, `SameSite=Lax` cookie. `/cuenta` and `/checkout` are protected in `proxy.ts`.
- **Server-side checkout**: the browser only sends product ids, sizes and quantities. The server validates them with zod, reads prices from the database, computes shipping, and reserves stock with a conditional `UPDATE … WHERE stock >= qty` inside a transaction, so stock never goes negative, even with concurrent orders. If one line fails, nothing is saved.
- **Account page**: real order history, editable name and the last shipping address (also used to prefill the checkout).
- **Favorites**: saved locally for guests and merged into the account on login.
- **Cart** in the browser (zustand, persisted in `localStorage`), with a slide-out drawer, search panel and responsive layout.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, zustand |
| Backend | Next.js route handlers (REST), zod, jose (JWT), bcryptjs |
| Database | PostgreSQL 17, Drizzle ORM and drizzle-kit migrations |
| Quality | Vitest (unit and integration tests against PostgreSQL), ESLint, GitHub Actions |
| Tooling | Docker Compose for the local database |

## REST API

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/products?category=&sort=price_asc\|price_desc` | Catalog with stock per size |
| GET | `/api/products/:id` | One product |
| POST | `/api/auth/register` · `/api/auth/login` · `/api/auth/logout` | Session management |
| GET · PATCH | `/api/auth/me` | Current user (and last address) · update name |
| GET · POST | `/api/orders` | Order history · place an order |
| GET · POST | `/api/favorites` | List · add favorites |
| DELETE | `/api/favorites/:productId` | Remove a favorite |

Errors are JSON (`{ "error": "...", "fields": { ... } }`) with the right status code: 400 invalid data, 401 no session, 404 not found, 409 email taken or not enough stock.

## Run it locally

Requirements: Node.js 20.12 or later and Docker.

```bash
git clone https://github.com/adrianasofiaespinoza/NEW.git
cd NEW
npm install
cp .env.example .env.local   # then set AUTH_SECRET (openssl rand -base64 32)
docker compose up -d         # PostgreSQL on localhost:5432 (also creates the test database)
npm run db:migrate
npm run db:seed
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript checks |
| `npm test` | Unit tests (integration tests are skipped without a database) |
| `npm run test:db` | Unit and integration tests against the `new_test` database |
| `npm run build` | Production build |
| `npm run db:generate` | New migration after editing `lib/db/schema.ts` |

The integration tests cover registration and login, prices taken from the database, stock decrements, transaction rollback, concurrent orders that must not oversell, and favorites.

## Project structure

```
app/            pages (App Router) and app/api route handlers
components/     UI components grouped by page
lib/            server logic (auth, catalog, orders, favorites), db schema, validation, client store
db/             migrations, seed data and seed script
proxy.ts        redirects to /login when there is no valid session
tests/          unit and integration tests (Vitest)
```

## Deploy

Works on Vercel with any PostgreSQL database (for example Neon). Set `DATABASE_URL` and `AUTH_SECRET` in the project settings, then run `npm run db:migrate` and `npm run db:seed` once against that database.

## My role

Individual project: design and frontend, the data model, the API, authentication, the checkout logic, tests and CI.
