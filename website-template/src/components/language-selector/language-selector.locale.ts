import type { Locale } from '@self/types';

const enUs = {
  ariaLabel: 'Select language',
  options: [
    { code: 'enUs', label: 'EN-US' },
    { code: 'ptBr', label: 'PT-BR' },
    { code: 'esEs', label: 'ES-ES' },
  ],
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  ariaLabel: 'Selecionar idioma',
  options: enUs.options,
};

const esEs: typeof enUs = {
  ariaLabel: 'Elegir idioma',
  options: enUs.options,
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
