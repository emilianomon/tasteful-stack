import type { Locale } from '@self/types';

const enUs = {
  openCommandMenuLabel: 'Open command menu',
  searchCommandLabel: 'Search...',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  openCommandMenuLabel: 'Abrir menu de comandos',
  searchCommandLabel: 'Buscar...',
};

const esEs: typeof enUs = {
  openCommandMenuLabel: 'Abrir menú de comandos',
  searchCommandLabel: 'Buscar...',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
