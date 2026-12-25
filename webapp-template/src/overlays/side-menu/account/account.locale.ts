import type { Locale } from '@self/types';

const enUs = {
  communityLabel: 'Community (soon)',
  docsLabel: 'Docs (soon)',
  logoutLabel: 'Log out',
  myAccountLabel: 'My Account',
  profileLabel: 'Profile',
  resourcesLabel: 'Resources',
  settingsLabel: 'Settings',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  communityLabel: 'Comunidade (em breve)',
  docsLabel: 'Docs (em breve)',
  logoutLabel: 'Sair',
  myAccountLabel: 'Minha conta',
  profileLabel: 'Perfil',
  resourcesLabel: 'Recursos',
  settingsLabel: 'Configurações',
};

const esEs: typeof enUs = {
  communityLabel: 'Comunidad (pronto)',
  docsLabel: 'Docs (pronto)',
  logoutLabel: 'Cerrar sesión',
  myAccountLabel: 'Mi cuenta',
  profileLabel: 'Perfil',
  resourcesLabel: 'Recursos',
  settingsLabel: 'Configuración',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
