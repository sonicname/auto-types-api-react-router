import type { ResolvedOptions, RouteInfo } from './types';

export function genRoutesDeclareFile(
  routesInfo: RouteInfo[],
  options: ResolvedOptions,
): string {
  const { loaderActionTypeName, payloadTypeName } = options;

  const routePaths = routesInfo
    .map(
      (i) =>
        `{ route: "${i.route}", loaderActionType: import("${i.path}").${loaderActionTypeName}, payloadType: import("${i.path}").${payloadTypeName} }`,
    )
    .join(' | ');

  return `/* eslint-disable @typescript-eslint/consistent-type-imports */
type ApiRoutes = ${routePaths};

type AllApiRoutes = ApiRoutes["route"];

type LoaderActionTypeForRoute<T extends ApiRoutes["route"]> =
  Extract<ApiRoutes, { route: T }> extends { loaderActionType: infer L }
    ? L
    : never

type PayloadTypeForRoute<T extends ApiRoutes["route"]> =
  Extract<ApiRoutes, { route: T }> extends { payloadType: infer P }
    ? P
    : never`;
}
