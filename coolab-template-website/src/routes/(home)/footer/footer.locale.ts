import type { Locale } from '@self/types';

const enUs = {
  copyright: '© 2026 Your SaaS. All rights reserved.',
  footerAriaLabel: 'Footer',
  links: {
    changelog: 'Changelog',
    cookies: 'Cookies',
    docs: 'Documentation',
    features: 'Features',
    helpCenter: 'Help center',
    howItWorks: 'How it works',
    privacy: 'Privacy',
    serviceStatus: 'Service status',
    terms: 'Terms',
  },
  navigationAriaLabel: 'Footer navigation',
  sections: {
    legal: 'Legal',
    menu: 'Menu',
    resources: 'Resources',
  },
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  copyright: '© 2026 Your SaaS. Todos os direitos reservados.',
  footerAriaLabel: 'Rodapé',
  links: {
    changelog: 'Novidades',
    cookies: 'Cookies',
    docs: 'Documentação',
    features: 'Recursos',
    helpCenter: 'Central de ajuda',
    howItWorks: 'Como funciona',
    privacy: 'Privacidade',
    serviceStatus: 'Status do serviço',
    terms: 'Termos',
  },
  navigationAriaLabel: 'Navegação do rodapé',
  sections: {
    legal: 'Legal',
    menu: 'Menu',
    resources: 'Recursos',
  },
};

const esEs: typeof enUs = {
  copyright: '© 2026 Your SaaS. Todos los derechos reservados.',
  footerAriaLabel: 'Pie de página',
  links: {
    changelog: 'Novedades',
    cookies: 'Cookies',
    docs: 'Documentación',
    features: 'Funciones',
    helpCenter: 'Centro de ayuda',
    howItWorks: 'Cómo funciona',
    privacy: 'Privacidad',
    serviceStatus: 'Estado del servicio',
    terms: 'Términos',
  },
  navigationAriaLabel: 'Navegación del pie',
  sections: {
    legal: 'Legal',
    menu: 'Menú',
    resources: 'Recursos',
  },
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
