# auto-types-api-react-router

Vite plugin that auto-generates TypeScript declaration files for React Router API routes.

## Install

```bash
npm install auto-types-api-react-router -D
```

## Usage

```typescript
// vite.config.ts
import autoTypesApiReactRouter from 'auto-types-api-react-router';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [autoTypesApiReactRouter()],
});
```

With React Router flat routes:

```typescript
autoTypesApiReactRouter({
  routesDir: 'app/routes/api+',
});
```

With custom options:

```typescript
autoTypesApiReactRouter({
  routesDir: 'src/routes/api+',
  routePrefix: '/v2/api/',
  outDir: 'types',
  outFile: 'my-api-routes.d.ts',
});
```

## Options

| Option | Type | Default | Description |
|---|---|---|---|
| `routesDir` | `string` | `app/api` | API routes directory, relative to cwd |
| `routePrefix` | `string` | `/api/` | Route URL prefix |
| `importPrefix` | `string` | *derived from `routesDir`* | Import path prefix in generated `.d.ts` |
| `outDir` | `string` | `@types` | Output directory for generated `.d.ts` |
| `outFile` | `string` | `api-routes.d.ts` | Output filename |
| `debounceMs` | `number` | `1000` | Debounce delay (ms) for transform hook |
| `fileFilter` | `RegExp` | `/(.*?)\/(.*?)\.ts/` | Regex to filter scanned files |
| `hmrFilter` | `RegExp` | *derived from `routesDir`* | Regex to trigger HMR re-generation |
| `loaderActionTypeName` | `string` | `LoaderActionType` | Exported type name for loader/action |
| `payloadTypeName` | `string` | `PayloadType` | Exported type name for payload |

> **Note:** `importPrefix` and `hmrFilter` are automatically derived from `routesDir` when not explicitly set. In most cases you only need to configure `routesDir`.

## Route File Convention

Each API route file should export these types:

```typescript
// app/api/users.ts
export type LoaderActionType = { id: string; name: string };
export type PayloadType = { name: string; email: string };
```

The plugin generates `@types/api-routes.d.ts` with:

```typescript
type ApiRoutes =
  | { route: "/api/users", loaderActionType: ..., payloadType: ... }
  | ...;

type AllApiRoutes = ApiRoutes["route"];
type LoaderActionTypeForRoute<T extends AllApiRoutes> = ...;
type PayloadTypeForRoute<T extends AllApiRoutes> = ...;
```

## License

MIT
