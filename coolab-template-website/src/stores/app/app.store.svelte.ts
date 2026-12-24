import { Store } from '@self/abstractions';
import { LocaleService, ThemeService } from '@self/services';
import type { Preferences, Theme } from '@self/types';

import { browser } from '$app/environment';

class AppStore extends Store<Preferences> {

  private readonly systemTheme: Theme;

  public get locale() {
    return this.state.locale;
  }

  public get theme() {
    return this.state.theme === 'system'
      ? this.systemTheme
      : this.state.theme;
  }

  public constructor() {
    super({
      locale: LocaleService.fallback,
      theme: ThemeService.fallback,
    });

    this.systemTheme = browser && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light';
  }

  public toggleTheme() {
    this.setTheme(this.theme === 'light'
      ? 'dark'
      : 'light');
  }

  public setTheme(theme: Theme) {
    this.state.theme = theme;
    this.syncClientPreferences();

    if(browser) {
      this.writeClientThemeCookie(theme);
    }
  }

  public setLocale(locale: Preferences['locale']) {
    this.state.locale = locale;
    this.syncClientPreferences();
  }

  public reset() {
    super.reset();
    this.syncClientPreferences();
  }

  public set(state: Partial<Preferences>) {
    super.set(state);
    this.syncClientPreferences();
  }

  private syncClientPreferences() {
    if(!browser) {
      return;
    }

    document.documentElement.lang = LocaleService.resolveHtmlLang(this.state.locale);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(this.theme);
  }

  private writeClientThemeCookie(theme: Theme) {
    const secure = window.location.protocol === 'https:';

    document.cookie = ThemeService.serializeClientCookie(theme, secure);
  }
}

const store = new AppStore();

export { store as AppStore };
