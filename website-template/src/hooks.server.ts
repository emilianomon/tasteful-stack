import { routes } from '@self/consts';
import { LocaleService, ThemeService } from '@self/services';
import type { Handle } from '@sveltejs/kit/hooks';

import { resolve as resolvePath } from '$app/paths';

export const handle: Handle = async ({ event, resolve }) => {
  const preferences = {
    locale: LocaleService.read(event.cookies),
    theme: ThemeService.read(event.cookies),
  };

  event.locals.preferences = preferences;

  const response = await resolve(event, {
    transformPageChunk({ html }) {
      return html
        .replace('%site.lang%', LocaleService.resolveHtmlLang(preferences.locale))
        .replace('%site.theme%', ThemeService.resolveTheme(preferences.theme, false))
        .replace('%site.themePreference%', preferences.theme);
    },
  });

  if(event.route.id === null || response.status === 404) {
    return new Response(null, {
      headers: { location: resolvePath(routes.home) },
      status: 303,
    });
  }

  return response;
};
