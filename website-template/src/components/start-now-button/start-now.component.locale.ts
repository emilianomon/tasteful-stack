import type { Locale } from '@self/types';

const enUs = {
  label: 'Get started',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  label: 'Começar',
};

const esEs: typeof enUs = {
  label: 'Comenzar',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
