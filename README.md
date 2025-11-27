# Frontend Assignment - Monorepo (Lerna + npm workspaces)

Run development:
1. `npm install`
2. `npm run dev:all`

This starts:
- json-server step1 => http://localhost:4001
- json-server step2 => http://localhost:4002
- Next.js web app => http://localhost:3000

Notes:
- Wizard submits directly to json-server (assignment requirement).
- Next.js API routes act as proxy for GET/autocomplete and as deployment gateway.
- Deploy `packages/web` to Vercel. json-server is used for local dev/testing only.