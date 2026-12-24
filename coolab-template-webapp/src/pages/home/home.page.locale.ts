import type { Locale } from '@self/types';

const enUs = {
  description: 'Routing, localization, theme persistence, service boundaries, and deployment scaffolding are ready for product code.',
  signedInAs(email: string) {
    const label = `Signed in as ${email}`;
    return label;
  },
  title: 'Your template foundation is ready',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'Roteamento, localização, persistência de tema, limites de serviço e estrutura de deploy estão prontos para o produto.',
  signedInAs(email: string) {
    const label = `Conectado como ${email}`;
    return label;
  },
  title: 'A fundação do seu template está pronta',
};

const esEs: typeof enUs = {
  description: 'El enrutamiento, la localización, la persistencia del tema, los límites de servicio y la estructura de despliegue están listos.',
  signedInAs(email: string) {
    const label = `Sesión iniciada como ${email}`;
    return label;
  },
  title: 'La base de tu plantilla está lista',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
