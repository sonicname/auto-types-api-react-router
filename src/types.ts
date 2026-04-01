export interface PluginOptions {
  /** Directory containing API route files, relative to cwd. Default: "app/routes/api+" */
  routesDir?: string;
  /** Route URL prefix. Default: "/api/" */
  routePrefix?: string;
  /** Import path prefix used in generated .d.ts. Default: "app/routes/api+/" */
  importPrefix?: string;
  /** Output directory for generated .d.ts, relative to cwd. Default: "@types" */
  outDir?: string;
  /** Output filename. Default: "api-routes.d.ts" */
  outFile?: string;
  /** Debounce milliseconds for transform hook. Default: 1000 */
  debounceMs?: number;
  /** Regex to filter scanned files. Default: /(.*?)\/(.*?)\.ts/ */
  fileFilter?: RegExp;
  /** Regex to match files for HMR re-generation. Default: /\/routes\/api\+/ */
  hmrFilter?: RegExp;
  /** Exported type name for loader/action from route files. Default: "LoaderActionType" */
  loaderActionTypeName?: string;
  /** Exported type name for payload from route files. Default: "PayloadType" */
  payloadTypeName?: string;
}

export interface ResolvedOptions {
  routesDir: string;
  routePrefix: string;
  importPrefix: string;
  outDir: string;
  outFile: string;
  debounceMs: number;
  fileFilter: RegExp;
  hmrFilter: RegExp;
  loaderActionTypeName: string;
  payloadTypeName: string;
}

export interface RouteInfo {
  route: string;
  path: string;
}
