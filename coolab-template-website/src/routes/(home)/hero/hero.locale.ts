import type { Locale } from '@self/types';

const enUs = {
  body: 'A flexible foundation to',
  heading: 'Build a SaaS customers rely on.',
  scrollLink: 'See how it works',
  statuses: {
    critical: 'Major outage',
    info: 'Notice',
    operational: 'All systems operational',
    warning: 'Degraded performance',
  },
  subjectPrefix: 'help you ',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  body: 'Uma base flexível para',
  heading: 'Crie um SaaS em que clientes confiam.',
  scrollLink: 'Veja como funciona',
  statuses: {
    critical: 'Indisponibilidade crítica',
    info: 'Aviso',
    operational: 'Todos os sistemas operacionais',
    warning: 'Desempenho degradado',
  },
  subjectPrefix: 'ajudar você a ',
};

const esEs: typeof enUs = {
  body: 'Una base flexible para',
  heading: 'Crea un SaaS en el que los clientes confíen.',
  scrollLink: 'Descubre cómo funciona',
  statuses: {
    critical: 'Interrupción grave',
    info: 'Aviso',
    operational: 'Todos los sistemas operativos',
    warning: 'Rendimiento degradado',
  },
  subjectPrefix: 'ayudarte a ',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
