import { CookieSource } from '@self/sources';
import type { LocaleCode } from '@self/types';
import type { Cookies } from '@sveltejs/kit';

class LocaleService {

  public readonly cookieName = 'coolab-template-website-locale';
  public readonly fallback: LocaleCode = 'enUs';
  public readonly codes: ReadonlyArray<LocaleCode> = [
    'enUs',
    'ptBr',
    'esEs',
  ];

  public isValid(value: string): value is LocaleCode {
    return this.codes.some((code) => code === value);
  }

  public resolve(value: string | undefined) {
    return value && this.isValid(value) ? value : this.fallback;
  }

  public read(cookies: Cookies) {
    return this.resolve(CookieSource.read(cookies, this.cookieName));
  }

  public resolveHtmlLang(locale: LocaleCode) {
    switch(locale) {
      case 'ptBr':
        return 'pt-BR';
      case 'esEs':
        return 'es-ES';
      case 'enUs':
        return 'en';
    }
  }

  public write(cookies: Cookies, locale: LocaleCode) {
    CookieSource.write(cookies, this.cookieName, locale);
  }
}

const service = new LocaleService();

export { service as LocaleService };
