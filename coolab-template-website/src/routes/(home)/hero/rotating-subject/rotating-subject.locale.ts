import type { Locale } from '@self/types';

const enUs = {
  subjects: [
    'launch faster.',
    'serve customers.',
    'grow with confidence.',
  ],
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  subjects: [
    'lançar mais rápido.',
    'atender clientes.',
    'crescer com confiança.',
  ],
};

const esEs: typeof enUs = {
  subjects: [
    'lanzar más rápido.',
    'atender a clientes.',
    'crecer con confianza.',
  ],
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
