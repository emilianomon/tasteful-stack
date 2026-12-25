import type { Locale } from '@self/types';

const enUs = {
  ariaLabel: 'Interface language',
  languages: {
    enUs: 'English',
    esEs: 'Spanish',
    ptBr: 'Portuguese',
  },
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  ariaLabel: 'Idioma da interface',
  languages: {
    enUs: 'Inglês',
    esEs: 'Espanhol',
    ptBr: 'Português',
  },
};

const esEs: typeof enUs = {
  ariaLabel: 'Idioma de la interfaz',
  languages: {
    enUs: 'Inglés',
    esEs: 'Español',
    ptBr: 'Portugués',
  },
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
