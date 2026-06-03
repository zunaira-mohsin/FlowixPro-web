# Flowix Pro Frontend

React + Vite frontend with an Express API (dev middleware / production server).

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended)
- [pnpm](https://pnpm.io/) (recommended) or npm

## Setup

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd FlowixProFrontend
```

```bash
pnpm install
```

Using npm instead:

```bash
npm install
```

### Environment variables (optional)

Create a `.env` file in the project root if you need custom API behavior:

```env
PING_MESSAGE=hello
PORT=3000
```

| Variable       | Description                          | Default   |
|----------------|--------------------------------------|-----------|
| `PING_MESSAGE` | Response for `GET /api/ping`         | `ping`    |
| `PORT`         | Production server port (`npm start`) | `3000`    |

## Run the project

### Development

Starts the Vite dev server with hot reload. The app is available at **http://localhost:8080**.

```bash
pnpm dev
```

```bash
npm run dev
```

### Production build

Builds the client (SPA) and server:

```bash
pnpm build
```

```bash
npm run build
```

Build only the client or server:

```bash
pnpm run build:client
pnpm run build:server
```

```bash
npm run build:client
npm run build:server
```

### Production run

Run after `build`. Serves the built app (default **http://localhost:3000**, or set `PORT`):

```bash
pnpm start
```

```bash
npm start
```

## Other commands

| Command              | Description                    |
|----------------------|--------------------------------|
| `pnpm test`          | Run tests once (Vitest)        |
| `pnpm run typecheck` | TypeScript check (`tsc`)       |
| `pnpm run format.fix`| Format code with Prettier      |

npm equivalents: `npm test`, `npm run typecheck`, `npm run format.fix`

## Git branches

List local and remote branches:

```bash
git branch -a
```

Fetch latest from remote, then list again:

```bash
git fetch --all
git branch -a
```

## Quick reference

```bash
# First time
pnpm install
pnpm dev

# Ship to production
pnpm build
pnpm start
```
