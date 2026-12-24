import type { Locale } from '@self/types';

const enUs = {
  backHomeLabel: 'Back home',
  fallbackMessage: 'This page does not exist or could not be loaded.',
  goToLoginLabel: 'Go to sign in',
  title: 'Something went wrong',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  backHomeLabel: 'Voltar ao início',
  fallbackMessage: 'Esta página não existe ou não pôde ser carregada.',
  goToLoginLabel: 'Ir para entrar',
  title: 'Algo deu errado',
};

const esEs: typeof enUs = {
  backHomeLabel: 'Volver al inicio',
  fallbackMessage: 'Esta página no existe o no se pudo cargar.',
  goToLoginLabel: 'Ir al inicio de sesión',
  title: 'Algo salió mal',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
