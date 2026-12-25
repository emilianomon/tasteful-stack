import type { Locale } from '@self/types';

const enUs = {
  authenticateLabel: 'Authenticate',
  emailLabel: 'Enter your email',
  emailPlaceholder: 'your@email.com',
  invalidEmail: 'Enter a valid email address.',
  subtitle: 'Let us Coolab.',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  authenticateLabel: 'Autenticar',
  emailLabel: 'Digite seu email',
  emailPlaceholder: 'seu@email.com',
  invalidEmail: 'Digite um endereço de email válido.',
  subtitle: 'Vamos colaborar.',
};

const esEs: typeof enUs = {
  authenticateLabel: 'Autenticar',
  emailLabel: 'Ingresa tu email',
  emailPlaceholder: 'tu@email.com',
  invalidEmail: 'Ingresa un correo electrónico válido.',
  subtitle: 'Colaboremos.',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
