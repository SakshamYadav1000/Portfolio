# Development Guide

## 1. Prerequisites

Install the following before starting:

| Requirement | Version |
|---|---|
| Node.js | 22.x |
| npm | Included with Node.js |
| Git | Latest stable version |

The repository includes an `.nvmrc` file specifying the intended Node.js version.

## 2. Clone the Repository

```bash
git clone https://github.com/SakshamYadav1000/Portfolio.git
cd Portfolio
```

## 3. Select the Node.js Version

If you use NVM:

```bash
nvm install
nvm use
```

Verify the installed versions:

```bash
node -v
npm -v
```

## 4. Install Dependencies

The frontend is maintained inside the `frontend/` directory.

```bash
cd frontend
npm ci
```

`npm ci` installs the exact dependency versions recorded in `package-lock.json`.

## 5. Start the Development Server

```bash
npm run dev
```

Vite starts the local development server and prints the local URL in the terminal.

Open that URL in your browser.

## 6. Available Commands

Run these commands from the `frontend/` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and generate the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Check Prettier formatting |

## 7. Production Build

Generate an optimized production build:

```bash
npm run build
```

The output is generated in:

```text
frontend/dist/
```

Preview the generated build:

```bash
npm run preview
```

## 8. Code Quality Checks

Before submitting changes, run:

```bash
npm run lint
npm run format:check
npm run build
```

All three commands should complete successfully.

If Prettier reports formatting issues, format the relevant files using:

```bash
npx prettier --write .
```

## 9. Project Configuration

Important configuration files:

| File | Purpose |
|---|---|
| `package.json` | Dependencies and npm scripts |
| `package-lock.json` | Dependency lockfile |
| `vite.config.ts` | Vite configuration |
| `tsconfig.json` | TypeScript project references |
| `tsconfig.app.json` | Application TypeScript configuration |
| `tsconfig.node.json` | Node-side TypeScript configuration |
| `eslint.config.js` | ESLint rules |
| `.prettierignore` | Prettier exclusions |
| `vercel.json` | Vercel routing configuration |

## 10. Environment Variables

The current portfolio frontend does not require environment variables for its core functionality.

An `.env.example` file is maintained at the repository root for environment-variable documentation or future configuration needs.

Never commit actual secrets or private credentials.

## 11. Backend

There is currently no active portfolio backend.

Do not install or start backend services when running the current frontend application.

Future backend services will be introduced only when required by specific portfolio functionality.