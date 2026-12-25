import { LocaleService } from '@self/services';
import { error } from '@sveltejs/kit';

import type { RequestHandler } from './$types';

function parseLocale(body: unknown) {
  if(!body || typeof body !== 'object' || !('locale' in body)) {
    return undefined;
  }

  const { locale } = body;

  return typeof locale === 'string' && LocaleService.isValid(locale)
    ? locale
    : undefined;
}

async function readLocale(request: Request) {
  try {
    return parseLocale(await request.json());
  } catch {
    return undefined;
  }
}

export const POST: RequestHandler = async ({ cookies, request }) => {
  const locale = await readLocale(request);

  if(!locale) {
    error(400, 'Invalid locale.');
  }

  LocaleService.write(cookies, locale);

  return Response.json({ locale });
};
