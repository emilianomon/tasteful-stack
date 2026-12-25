import type { Locale } from '@self/types';

const enUs = {
  descriptions: {
    active: 'We are actively investigating an incident affecting core service availability.',
    operational: 'No active incidents are affecting Your SaaS services.',
  },
  features: {
    api: 'API',
    authentication: 'Authentication',
    notifications: 'Notifications',
    webApp: 'Web App',
  },
  labels: {
    range: 'Last 7 days',
    sampleStatus: 'Sample data',
    sectionKicker: 'Service health',
    sectionTitle: 'Uptime over the past 7 days',
    timelineEnd: 'Today',
    timelineStart: '7 days ago',
    uptime: 'uptime',
  },
  statuses: {
    critical: 'Major outage',
    info: 'Notice',
    operational: 'Operational',
    warning: 'Degraded performance',
  },
  timeline: {
    ariaSuffix: 'uptime timeline',
    descriptors: {
      critical: 'critical incident',
      info: 'informational event',
      warning: 'warning',
    },
  },
  title: 'All systems operational',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  descriptions: {
    active: 'Estamos investigando ativamente um incidente que afeta a disponibilidade principal do serviço.',
    operational: 'Nenhum incidente ativo está afetando os serviços do Your SaaS.',
  },
  features: {
    api: 'API',
    authentication: 'Autenticação',
    notifications: 'Notificações',
    webApp: 'Aplicativo web',
  },
  labels: {
    range: 'Últimos 7 dias',
    sampleStatus: 'Dados de exemplo',
    sectionKicker: 'Saúde do serviço',
    sectionTitle: 'Disponibilidade nos últimos 7 dias',
    timelineEnd: 'Hoje',
    timelineStart: 'Há 7 dias',
    uptime: 'de disponibilidade',
  },
  statuses: {
    critical: 'Indisponibilidade crítica',
    info: 'Aviso',
    operational: 'Operacional',
    warning: 'Desempenho degradado',
  },
  timeline: {
    ariaSuffix: 'linha do tempo de disponibilidade',
    descriptors: {
      critical: 'incidente crítico',
      info: 'evento informativo',
      warning: 'alerta',
    },
  },
  title: 'Todos os sistemas operacionais',
};

const esEs: typeof enUs = {
  descriptions: {
    active: 'Estamos investigando activamente un incidente que afecta la disponibilidad principal del servicio.',
    operational: 'Ningún incidente activo afecta los servicios de Your SaaS.',
  },
  features: {
    api: 'API',
    authentication: 'Autenticación',
    notifications: 'Notificaciones',
    webApp: 'Aplicación web',
  },
  labels: {
    range: 'Últimos 7 días',
    sampleStatus: 'Datos de ejemplo',
    sectionKicker: 'Salud del servicio',
    sectionTitle: 'Disponibilidad en los últimos 7 días',
    timelineEnd: 'Hoy',
    timelineStart: 'Hace 7 días',
    uptime: 'de disponibilidad',
  },
  statuses: {
    critical: 'Interrupción grave',
    info: 'Aviso',
    operational: 'Operativo',
    warning: 'Rendimiento degradado',
  },
  timeline: {
    ariaSuffix: 'línea de tiempo de disponibilidad',
    descriptors: {
      critical: 'incidente crítico',
      info: 'evento informativo',
      warning: 'advertencia',
    },
  },
  title: 'Todos los sistemas operativos',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
