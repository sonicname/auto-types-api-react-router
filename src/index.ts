import { debounce } from 'es-toolkit';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { genRoutesDeclareFile } from './generator';
import type { PluginOptions, ResolvedOptions } from './types';
import { parsePathToRouteInfo, readDirRecursive } from './utils';

const defaults = {
  routesDir: 'app/api',
  routePrefix: '/api/',
  outDir: '@types',
  outFile: 'api-routes.d.ts',
  debounceMs: 1000,
  fileFilter: /(.*?)\/(.*?)\.ts/,
  loaderActionTypeName: 'LoaderActionType',
  payloadTypeName: 'PayloadType',
} satisfies Omit<ResolvedOptions, 'importPrefix' | 'hmrFilter'>;

function resolveOptions(options?: PluginOptions): ResolvedOptions {
  const routesDir = options?.routesDir ?? defaults.routesDir;
  // Escape special regex chars in routesDir for hmrFilter
  const escapedDir = routesDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  return {
    ...defaults,
    ...options,
    routesDir,
    // Auto-derive from routesDir if not explicitly provided
    importPrefix: options?.importPrefix ?? `${routesDir}/`,
    hmrFilter: options?.hmrFilter ?? new RegExp(`/${escapedDir}/`),
  };
}

export default function autoTypesApiReactRouter(
  options?: PluginOptions,
): Plugin {
  const config = resolveOptions(options);
  const cwd = process.cwd();
  const apiPath = resolve(cwd, config.routesDir);

  let currentDts = '';

  function genTypeFiles() {
    const paths = readDirRecursive(apiPath).filter((path) =>
      config.fileFilter.test(path),
    );

    const routesInfo = parsePathToRouteInfo(
      paths,
      config.routePrefix,
      config.importPrefix,
    );

    mkdirSync(resolve(cwd, config.outDir), { recursive: true });

    const dts = genRoutesDeclareFile(routesInfo, config);

    if (currentDts === dts) {
      return;
    }

    currentDts = dts;
    writeFileSync(resolve(cwd, config.outDir, config.outFile), dts);
  }

  const debouncedGenTypeFiles = debounce(genTypeFiles, config.debounceMs);

  return {
    name: 'auto-types-api-react-router',
    enforce: 'post',
    handleHotUpdate: async ({ file, modules }) => {
      if (config.hmrFilter.test(file)) {
        genTypeFiles();
      }
      return modules;
    },
    buildStart() {
      genTypeFiles();
    },
    buildEnd() {
      genTypeFiles();
    },
    transform() {
      debouncedGenTypeFiles();
    },
  };
}

export type { PluginOptions, ResolvedOptions, RouteInfo } from './types';
