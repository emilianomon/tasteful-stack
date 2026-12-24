import type { Locale } from '@self/types';

const enUs = {
  eyebrow: 'HOW IT WORKS',
  headline: 'From first setup to everyday growth.',
  items: [
    {
      description: 'Create your account and give your SaaS a clear starting point.',
      id: 'start',
      title: 'Start',
    },
    {
      description: 'Choose the settings, workflows, and experience that fit your customers.',
      id: 'configure',
      title: 'Configure',
    },
    {
      description: 'Bring your team together with roles and access that stay easy to manage.',
      id: 'invite',
      title: 'Invite',
    },
    {
      description: 'Connect the tools and services your business already depends on.',
      id: 'connect',
      title: 'Connect',
    },
    {
      description: 'Launch, learn from real usage, and improve as your business grows.',
      id: 'launch',
      title: 'Launch',
    },
  ],
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  eyebrow: 'COMO FUNCIONA',
  headline: 'Da primeira configuração ao crescimento diário.',
  items: [
    {
      description: 'Crie sua conta e dê ao seu SaaS um ponto de partida claro.',
      id: 'start',
      title: 'Comece',
    },
    {
      description: 'Escolha configurações, fluxos e experiências adequados aos seus clientes.',
      id: 'configure',
      title: 'Configure',
    },
    {
      description: 'Reúna seu time com funções e acessos fáceis de administrar.',
      id: 'invite',
      title: 'Convide',
    },
    {
      description: 'Conecte as ferramentas e serviços que sua empresa já utiliza.',
      id: 'connect',
      title: 'Conecte',
    },
    {
      description: 'Lance, aprenda com o uso real e evolua conforme o negócio cresce.',
      id: 'launch',
      title: 'Lance',
    },
  ],
};

const esEs: typeof enUs = {
  eyebrow: 'CÓMO FUNCIONA',
  headline: 'Desde la primera configuración hasta el crecimiento diario.',
  items: [
    {
      description: 'Crea tu cuenta y dale a tu SaaS un punto de partida claro.',
      id: 'start',
      title: 'Empieza',
    },
    {
      description: 'Elige la configuración, los flujos y la experiencia que necesitan tus clientes.',
      id: 'configure',
      title: 'Configura',
    },
    {
      description: 'Reúne a tu equipo con roles y accesos fáciles de administrar.',
      id: 'invite',
      title: 'Invita',
    },
    {
      description: 'Conecta las herramientas y los servicios que tu empresa ya utiliza.',
      id: 'connect',
      title: 'Conecta',
    },
    {
      description: 'Lanza, aprende del uso real y mejora a medida que crece el negocio.',
      id: 'launch',
      title: 'Lanza',
    },
  ],
};

const options = {
  enUs,
  esEs,
  ptBr,
} satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
