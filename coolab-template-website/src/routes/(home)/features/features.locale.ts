import type { Locale } from '@self/types';

const enUs = {
  body: 'Your SaaS brings the essentials together in a clear, adaptable experience for customers and teams.',
  features: [
    {
      description: 'Give every customer a focused place to manage their work and account.',
      id: 'workspace',
      title: 'Workspace',
    },
    {
      description: 'Turn activity into useful metrics that support better product and business decisions.',
      id: 'analytics',
      title: 'Analytics',
    },
    {
      description: 'Reduce repetitive work with dependable rules, triggers, and scheduled actions.',
      id: 'automation',
      title: 'Automation',
    },
    {
      description: 'Connect the services your customers already use through stable integrations.',
      id: 'integrations',
      title: 'Integrations',
    },
    {
      description: 'Control access with clear roles and permissions that grow with each account.',
      id: 'permissions',
      title: 'Permissions',
    },
    {
      description: 'Make guidance, updates, and help easy to find when customers need them.',
      id: 'support',
      title: 'Support',
    },
  ],
  heading: 'The essentials for a dependable SaaS experience.',
  tagline: 'Features',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  body: 'Your SaaS reúne o essencial em uma experiência clara e adaptável para clientes e equipes.',
  features: [
    {
      description: 'Dê a cada cliente um lugar focado para administrar o trabalho e a conta.',
      id: 'workspace',
      title: 'Workspace',
    },
    {
      description: 'Transforme atividade em métricas úteis para decisões melhores de produto e negócio.',
      id: 'analytics',
      title: 'Análises',
    },
    {
      description: 'Reduza tarefas repetitivas com regras, gatilhos e ações agendadas confiáveis.',
      id: 'automation',
      title: 'Automação',
    },
    {
      description: 'Conecte os serviços que seus clientes já usam por meio de integrações estáveis.',
      id: 'integrations',
      title: 'Integrações',
    },
    {
      description: 'Controle acessos com funções e permissões claras que acompanham cada conta.',
      id: 'permissions',
      title: 'Permissões',
    },
    {
      description: 'Facilite o acesso a orientações, novidades e ajuda quando clientes precisarem.',
      id: 'support',
      title: 'Suporte',
    },
  ],
  heading: 'O essencial para uma experiência SaaS confiável.',
  tagline: 'Recursos',
};

const esEs: typeof enUs = {
  body: 'Your SaaS reúne lo esencial en una experiencia clara y adaptable para clientes y equipos.',
  features: [
    {
      description: 'Ofrece a cada cliente un lugar enfocado para administrar su trabajo y su cuenta.',
      id: 'workspace',
      title: 'Espacio de trabajo',
    },
    {
      description: 'Convierte la actividad en métricas útiles para tomar mejores decisiones.',
      id: 'analytics',
      title: 'Analítica',
    },
    {
      description: 'Reduce tareas repetitivas con reglas, activadores y acciones programadas confiables.',
      id: 'automation',
      title: 'Automatización',
    },
    {
      description: 'Conecta los servicios que tus clientes ya usan mediante integraciones estables.',
      id: 'integrations',
      title: 'Integraciones',
    },
    {
      description: 'Controla el acceso con roles y permisos claros que crecen con cada cuenta.',
      id: 'permissions',
      title: 'Permisos',
    },
    {
      description: 'Facilita el acceso a orientación, novedades y ayuda cuando los clientes la necesitan.',
      id: 'support',
      title: 'Soporte',
    },
  ],
  heading: 'Lo esencial para una experiencia SaaS confiable.',
  tagline: 'Funciones',
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
