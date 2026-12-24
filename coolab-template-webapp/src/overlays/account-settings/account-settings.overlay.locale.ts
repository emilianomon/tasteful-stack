import type { Locale } from '@self/types';

const enUs = {
  description: 'Adjust interface preferences for this device.',
  languageLabel: 'Language',
  themeLabel: 'Theme',
  title: 'Settings',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'Ajuste as preferências da interface para este dispositivo.',
  languageLabel: 'Idioma',
  themeLabel: 'Tema',
  title: 'Configurações',
};

const esEs: typeof enUs = {
  description: 'Ajusta las preferencias de la interfaz para este dispositivo.',
  languageLabel: 'Idioma',
  themeLabel: 'Tema',
  title: 'Configuración',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
