import type { Locale } from '@self/types';

const enUs = {
  description: 'Your SaaS is a flexible foundation for launching, operating, and growing a dependable software service.',
  title: 'Your SaaS | Build, launch, and grow with confidence',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'Your SaaS é uma base flexível para lançar, operar e fazer crescer um serviço de software confiável.',
  title: 'Your SaaS | Crie, lance e cresça com confiança',
};

const esEs: typeof enUs = {
  description: 'Your SaaS es una base flexible para lanzar, operar y hacer crecer un servicio de software confiable.',
  title: 'Your SaaS | Crea, lanza y crece con confianza',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
