import { LocaleService, ThemeService } from '@self/services';
import type { Handle } from '@sveltejs/kit/hooks';

export const handle: Handle = async ({ event, resolve }) => {
  const preferences = {
    locale: LocaleService.read(event.cookies),
    theme: ThemeService.read(event.cookies),
  };

  event.locals.preferences = preferences;

  return resolve(event, {
    transformPageChunk({ html }) {
      return html
        .replace('%site.lang%', LocaleService.resolveHtmlLang(preferences.locale))
        .replace('%site.theme%', ThemeService.resolveTheme(preferences.theme, false))
        .replace('%site.themePreference%', preferences.theme);
    },
  });
};
