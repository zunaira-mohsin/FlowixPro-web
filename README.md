# Flowix Pro Frontend

React + Vite single-page application.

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

Builds the static site to `dist/spa`:

```bash
pnpm build
```

```bash
npm run build
```

### Preview production build locally

```bash
pnpm preview
```

```bash
npm run preview
```

## Other commands

| Command               | Description              |
|-----------------------|--------------------------|
| `pnpm test`           | Run tests once (Vitest)  |
| `pnpm run typecheck`  | TypeScript check (`tsc`) |
| `pnpm run format.fix` | Format code with Prettier |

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

# Production build
pnpm build
pnpm preview
```
