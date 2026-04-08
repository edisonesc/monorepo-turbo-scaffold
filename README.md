# Monorepo

## Dev Servers

| App | Command | URL |
|-----|---------|-----|
| host-app | `npx turbo run dev --filter=@repo/host-app` | http://localhost:3000 |
| project-a | `npx turbo run dev --filter=@repo/app-project-a` | http://localhost:3001 |
| project-b | `npx turbo run dev --filter=@repo/app-project-b` | http://localhost:3002 |
| all at once | `npm run dev` | all three |
