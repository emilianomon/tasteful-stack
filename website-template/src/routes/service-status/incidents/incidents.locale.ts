import type { Locale } from '@self/types';

const enUs = {
  description: 'Recent events derived from the same incident history that powers the uptime timeline.',
  eventTypes: {
    identified: 'Identified',
    info: 'Started',
    investigating: 'Investigating',
    monitoring: 'Monitoring',
    resolved: 'Resolved',
  },
  features: {
    api: 'API',
    authentication: 'Authentication',
    notifications: 'Notifications',
    webApp: 'Web App',
  },
  groupLocaleCode: 'en-US',
  severity: {
    critical: 'Critical',
    info: 'Info',
    warning: 'Warning',
  },
  timeLocaleCode: 'en-US',
  title: 'Past incidents',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'Eventos recentes derivados do mesmo histórico de incidentes que alimenta a linha do tempo de disponibilidade.',
  eventTypes: {
    identified: 'Identificado',
    info: 'Iniciado',
    investigating: 'Investigando',
    monitoring: 'Monitorando',
    resolved: 'Resolvido',
  },
  features: {
    api: 'API',
    authentication: 'Autenticação',
    notifications: 'Notificações',
    webApp: 'Aplicativo web',
  },
  groupLocaleCode: 'pt-BR',
  severity: {
    critical: 'Crítico',
    info: 'Info',
    warning: 'Alerta',
  },
  timeLocaleCode: 'pt-BR',
  title: 'Incidentes anteriores',
};

const esEs: typeof enUs = {
  description: 'Eventos recientes derivados del mismo historial de incidentes que alimenta la línea de tiempo de disponibilidad.',
  eventTypes: {
    identified: 'Identificado',
    info: 'Iniciado',
    investigating: 'Investigando',
    monitoring: 'Monitoreando',
    resolved: 'Resuelto',
  },
  features: {
    api: 'API',
    authentication: 'Autenticación',
    notifications: 'Notificaciones',
    webApp: 'Aplicación web',
  },
  groupLocaleCode: 'es-ES',
  severity: {
    critical: 'Crítico',
    info: 'Info',
    warning: 'Advertencia',
  },
  timeLocaleCode: 'es-ES',
  title: 'Incidentes anteriores',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
