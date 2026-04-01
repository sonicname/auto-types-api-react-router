import { readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import type { RouteInfo } from './types';

export function readDirRecursive(
  inputPath: string,
  prefix = '',
): string[] {
  const entries = readdirSync(inputPath);
  return entries.reduce<string[]>((result, entry) => {
    result.push(prefix + entry);
    const fullPath = resolve(inputPath, entry);
    if (statSync(fullPath).isDirectory()) {
      result.push(...readDirRecursive(fullPath, `${prefix}${entry}/`));
    }
    return result;
  }, []);
}

export function parsePathToRouteInfo(
  paths: string[],
  prefix: string,
  prefixForFilePath: string,
): RouteInfo[] {
  return paths
    .sort((a, b) => a.length - b.length)
    .map((path) => {
      const segments = path
        .replace(/(.*?)\/pages/, '$1')
        .replace(/\.ts$/, '')
        .split('/');

      const routePath = (
        prefix +
        segments
          .filter((segment) => !segment.startsWith('_'))
          .map((segment) => segment.replace(/\+/g, '').replace(/\./g, '/'))
          .join('/')
      )
        .replace(/\/index/g, '')
        .replace(/\./g, '/');

      return {
        route: routePath,
        path: `${prefixForFilePath}${path}`,
      };
    });
}
