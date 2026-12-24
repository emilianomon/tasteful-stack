import type { Locale } from '@self/types';

const enUs = {
  toggleSideMenuLabel: 'Toggle side menu',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  toggleSideMenuLabel: 'Alternar menu lateral',
};

const esEs: typeof enUs = {
  toggleSideMenuLabel: 'Alternar menú lateral',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
