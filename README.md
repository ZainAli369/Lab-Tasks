# NYX Store — NestJS + React (axios)

## Run it

```bash
# 1. API  (http://localhost:3000/api)
cd server
npm install
npm run start:dev

# 2. Frontend  (http://localhost:5173)
cd client
npm install
npm run dev
```

Vite forwards every `/api/...` request to NestJS, so no CORS setup is needed in development.
For production: `npm run build` in `client`, then start the server — it serves `client/dist` too.

## How front end and back end connect

```
React component → api/*.js (axios) → /api/... → NestJS controller → service
```

- `client/src/api/client.js` — one axios instance (`baseURL: /api`). It unwraps the
  `{ success, data }` envelope and turns API errors into a normal `Error` with the server's message.
- `client/src/api/products.js | cart.js | orders.js | auth.js` — one small function per endpoint.
- `CartContext` and `AuthContext` hold shared state, so the navbar cart count updates everywhere.

## API endpoints (all under `/api`)

| Method | Path | What it does |
|---|---|---|
| GET | `/products?category=Puffers` | List products (optional filter) |
| GET | `/products/:id` | One product |
| POST / PATCH / DELETE | `/products[/:id]` | Admin only (header `x-role: admin`) |
| GET | `/categories` | List categories |
| GET | `/cart` | Current cart |
| POST | `/cart/items` | `{ productId, quantity }` |
| PATCH | `/cart/items/:productId` | `{ quantity }` |
| DELETE | `/cart/items/:productId` | Remove an item |
| POST | `/orders` | Checkout: `{ customerName, email, address }` |
| GET | `/orders/:id` | Order details |
| POST | `/auth/signup` | `{ firstName, lastName, email, phone?, password }` |
| POST | `/auth/login` | `{ email, password }` |

Data is kept in memory, so it resets when the server restarts.

## Folder structure

```
client/src
├── api/            axios instance + one file per resource
├── context/        CartContext, AuthContext
├── hooks/          useProducts, useForm
├── components/
│   ├── ui/         Button, Panel, Alert, Loader
│   ├── forms/      FormField, AuthCard
│   ├── layout/     Layout, Navbar, Footer, Logo, NewsletterForm
│   ├── home/       Hero
│   ├── products/   ProductGrid, ProductCard, JacketArt, CategoryFilter
│   └── cart/       CartItemRow, QuantityInput, CheckoutForm
└── pages/          Home, Cart, Login, Signup, OrderConfirmed, NotFound

server/src
├── common/         roles guard + decorator, logger, response interceptor, error filter
├── products/  categories/  cart/  orders/  auth/   (module, controller, service, dto)
└── main.ts         /api prefix, validation, CORS, serves the built client
```

## Docker and CI/CD (Lab 13)

| Image | What is inside |
|---|---|
| `<username>/nyx-store-server` | NestJS API on port 3000 |
| `<username>/nyx-store-client` | React build served by nginx, which forwards `/api` to the server |

### Run with Docker

```bash
cp .env.example .env        # set DOCKERHUB_USERNAME
docker compose up --build   # build here, or:
docker compose pull && docker compose up --no-build   # use the Docker Hub images
```

Website: http://localhost:8080, API: http://localhost:3000/api

### Pipeline (`.github/workflows/ci-cd.yml`)

```
push → build server + client → build images → run + smoke test → push to Docker Hub
```

Pull requests run everything except the push. Images are tagged `latest` and with the commit SHA.

### GitHub secrets

Add these in **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token with Read & Write permission |
