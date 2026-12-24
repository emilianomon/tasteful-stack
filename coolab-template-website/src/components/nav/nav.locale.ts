import type { Locale } from '@self/types';

const enUs = {
  closeSectionMenuAriaLabel: 'Close section menu',
  homeAriaLabel: 'Your SaaS home',
  links: {
    features: 'Features',
    howItWorks: 'How it works',
    serviceStatus: 'Status',
  },
  openSectionMenuAriaLabel: 'Open section menu',
  primaryAriaLabel: 'Primary',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  closeSectionMenuAriaLabel: 'Fechar menu de seções',
  homeAriaLabel: 'Início do Your SaaS',
  links: {
    features: 'Recursos',
    howItWorks: 'Como funciona',
    serviceStatus: 'Status',
  },
  openSectionMenuAriaLabel: 'Abrir menu de seções',
  primaryAriaLabel: 'Principal',
};

const esEs: typeof enUs = {
  closeSectionMenuAriaLabel: 'Cerrar menú de secciones',
  homeAriaLabel: 'Inicio de Your SaaS',
  links: {
    features: 'Funciones',
    howItWorks: 'Cómo funciona',
    serviceStatus: 'Estado',
  },
  openSectionMenuAriaLabel: 'Abrir menú de secciones',
  primaryAriaLabel: 'Principal',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
