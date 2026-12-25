import { AuthenticatedLayout } from '@self/layouts';
import {
  AuthenticationPage,
  ErrorPage,
  HomePage,
  UsagePage,
} from '@self/pages';
import { UserStore, WorkspaceStore } from '@self/stores';
import { createRouter } from 'sv-router';

export const authenticatedRoutes = {
  home: '/',
  usage: '/usage',
} satisfies Record<string, `/${string}`>;

export const unauthenticatedRoutes = {
  authentication: '/authentication',
} satisfies Record<string, `/${string}`>;

export const errorRoute = '/error';

const authenticatedRoutePathnames: ReadonlyArray<string> = Object.values(authenticatedRoutes);

export function normalizePathname(pathname: string) {
  const pathnameWithoutTrailingSlash = pathname === '/'
    ? pathname
    : pathname.replace(/\/+$/, '');
  const normalizedPathname = pathnameWithoutTrailingSlash.toLowerCase();
  return normalizedPathname;
}

export const router = createRouter({
  '(*notFound)': ErrorPage,
  '/': {
    [authenticatedRoutes.home]: HomePage,
    [authenticatedRoutes.usage]: UsagePage,
    layout: AuthenticatedLayout,
  },
  [errorRoute]: ErrorPage,
  [unauthenticatedRoutes.authentication]: AuthenticationPage,
  hooks: {
    beforeLoad: async ({ pathname }) => {
      const normalizedPathname = normalizePathname(pathname);

      if(normalizedPathname === errorRoute) {
        return;
      }

      if(!UserStore.state.data.isAuthenticated) {
        if(authenticatedRoutePathnames.includes(normalizedPathname)) {
          await Promise.resolve();
          await router.navigate(unauthenticatedRoutes.authentication, {
            replace: true,
            viewTransition: true,
          });
        }

        return;
      }

      await WorkspaceStore.load();

      if(normalizedPathname === unauthenticatedRoutes.authentication) {
        await router.navigate(authenticatedRoutes.home, {
          replace: true,
          viewTransition: true,
        });
      }
    },
  },
});
