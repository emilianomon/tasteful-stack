import type { Locale } from '@self/types';

const enUs = {
  description: 'Current Your SaaS service uptime and recent incident history.',
  title: 'Service status | Your SaaS',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'Disponibilidade atual dos serviços do Your SaaS e histórico recente de incidentes.',
  title: 'Status do serviço | Your SaaS',
};

const esEs: typeof enUs = {
  description: 'Disponibilidad actual de los servicios de Your SaaS e historial reciente de incidentes.',
  title: 'Estado del servicio | Your SaaS',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
