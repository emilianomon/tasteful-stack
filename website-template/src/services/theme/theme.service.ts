import { CookieSource } from '@self/sources';
import type { Theme, ThemePreference } from '@self/types';
import type { Cookies } from '@sveltejs/kit';

class ThemeService {

  public readonly cookieName = 'coolab-template-website-theme';
  public readonly fallback: ThemePreference = 'system';
  private readonly themes: Array<Theme> = [
    'light',
    'dark',
  ];

  public isValid(value: string): value is Theme {
    return this.themes.some((theme) => theme === value);
  }

  public resolve(value: string | undefined) {
    return value && this.isValid(value) ? value : this.fallback;
  }

  public read(cookies: Cookies) {
    return this.resolve(CookieSource.read(cookies, this.cookieName));
  }

  public resolveTheme(theme: ThemePreference, prefersDark: boolean): Theme {
    if(theme !== 'system') {
      return theme;
    }

    return prefersDark ? 'dark' : 'light';
  }

  public serializeClientCookie(theme: Theme, secure: boolean) {
    return [
      `${this.cookieName}=${theme}`,
      'Path=/',
      `Max-Age=${CookieSource.maxAge}`,
      'SameSite=Lax',
      secure ? 'Secure' : '',
    ].filter(Boolean).join('; ');
  }

  public write(cookies: Cookies, theme: Theme) {
    CookieSource.write(cookies, this.cookieName, theme);
  }
}

const service = new ThemeService();

export { service as ThemeService };
