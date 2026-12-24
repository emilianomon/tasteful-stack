import type { Cookies } from '@sveltejs/kit';

type CookieWriteOptions = NonNullable<Parameters<Cookies['set']>[2]>;

class CookieSource {

  public readonly maxAge = 60 * 60 * 24 * 365;

  public read(cookies: Cookies, name: string) {
    return cookies.get(name);
  }

  public write(
    cookies: Cookies,
    name: string,
    value: string,
    options: Partial<CookieWriteOptions> = {},
  ) {
    cookies.set(name, value, {
      httpOnly: false,
      maxAge: this.maxAge,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      ...options,
    });
  }
}

const source = new CookieSource();

export { source as CookieSource };
