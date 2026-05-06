# EcoCart (Eco-Friendly Product Store)

An eco‑friendly product store project built with TypeScript in a pnpm workspace (monorepo), including a backend API server and shared packages.

- **Live Demo:** https://ecocart-store.netlify.app/
- **Repository:** https://github.com/Eman-W123/EcoCart-eco-friendly-product-store-

## About

EcoCart is a sustainability-focused e-commerce project aimed at showcasing eco-friendly products in a clean, modern storefront experience. The codebase is organized as a TypeScript-first monorepo so multiple apps/services and shared libraries can evolve together.

This repository currently includes an API server package and workspace tooling for typechecking and builds.

## What this project is

EcoCart is structured as a **pnpm workspace** (monorepo). It’s set up to host multiple packages (apps, services, shared libraries) that can be built and type-checked together.

At the moment, the repository includes an **API server** package built with Express and common backend tooling.

## Tech stack (current)

- **Language:** TypeScript
- **Package manager:** pnpm (required)
- **Backend (API):** Node.js + Express
- **Database/ORM:** Drizzle ORM (package present)
- **Validation:** Zod (workspace package present)
- **Logging:** Pino

## Repository structure

> This is a high-level overview of the current folders in the repo root.

- `artifacts/` — runnable build artifacts / apps / services in the workspace
  - `artifacts/api-server/` — Express API server
- `lib/` — shared libraries (workspace packages)
- `scripts/` — internal scripts/utilities for the workspace
- `attached_assets/` — assets used by the project/repo

## Getting started

### Prerequisites

- **Node.js** (LTS recommended)
- **pnpm**

> This repo enforces pnpm usage. If you try to install with npm/yarn, the install will fail.

### Install

```bash
pnpm install
```

### Typecheck everything

```bash
pnpm run typecheck
```

### Build everything

```bash
pnpm run build
```

## Running the API server

The API server lives in `artifacts/api-server`.

### Development

```bash
cd artifacts/api-server
pnpm run dev
```

### Production build + start

```bash
cd artifacts/api-server
pnpm run build
pnpm run start
```

## Scripts (workspace root)

These are the main scripts available at the repository root:

- `pnpm run typecheck` — typecheck workspace packages
- `pnpm run build` — typecheck + build workspace packages

## Environment variables

This project may require environment variables depending on how you configure the database, auth, and deployment.

Create a `.env` file where appropriate (for example in `artifacts/api-server/`) and add values such as:

- `PORT` — API server port
- `DATABASE_URL` — database connection string

> Note: exact variables depend on your implementation. Add/adjust as your code evolves.

## Roadmap / ideas

- Product catalog (eco-friendly goods)
- Cart and checkout
- User accounts and order history
- Sustainability badges / impact metrics per product
- Admin dashboard for inventory and orders

## Contributing

Contributions are welcome.

1. Fork the repo
2. Create a feature branch
3. Commit changes
4. Open a pull request

## License

MIT (see package metadata).