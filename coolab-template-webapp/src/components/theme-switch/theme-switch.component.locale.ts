import type { Locale } from '@self/types';

const enUs = {
  ariaLabel: 'Toggle color theme',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  ariaLabel: 'Alternar tema de cores',
};

const esEs: typeof enUs = {
  ariaLabel: 'Cambiar tema de color',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
