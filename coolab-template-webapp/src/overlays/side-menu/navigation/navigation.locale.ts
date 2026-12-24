import type { Locale } from '@self/types';

const enUs = {
  homeLabel: 'Home',
  navigationLabel: 'Navigation',
  usageLabel: 'Usage',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  homeLabel: 'Início',
  navigationLabel: 'Navegação',
  usageLabel: 'Uso',
};

const esEs: typeof enUs = {
  homeLabel: 'Inicio',
  navigationLabel: 'Navegación',
  usageLabel: 'Uso',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
