import type { Locale } from '@self/types';

const enUs = {
  ariaLabel: 'Toggle theme',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  ariaLabel: 'Trocar tema',
};

const esEs: typeof enUs = {
  ariaLabel: 'Cambiar tema',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
