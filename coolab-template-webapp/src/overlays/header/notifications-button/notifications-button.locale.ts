import type { Locale } from '@self/types';

const enUs = {
  ariaLabel(count: number) {
    const label = `Notifications, ${count} unread`;
    return label;
  },
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  ariaLabel(count: number) {
    const label = `Notificações, ${count} não lidas`;
    return label;
  },
};

const esEs: typeof enUs = {
  ariaLabel(count: number) {
    const label = `Notificaciones, ${count} sin leer`;
    return label;
  },
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
