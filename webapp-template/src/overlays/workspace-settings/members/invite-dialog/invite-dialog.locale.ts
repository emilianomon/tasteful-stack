import type { Locale } from '@self/types';

const enUs = {
  cancelLabel: 'Cancel',
  description: 'Enter an email to invite a workspace member.',
  emailLabel: 'Email',
  inviteLabel: 'Invite',
  placeholder: 'person@company.com',
  title: 'Invite member',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  cancelLabel: 'Cancelar',
  description: 'Digite um email para convidar um membro do workspace.',
  emailLabel: 'Email',
  inviteLabel: 'Convidar',
  placeholder: 'pessoa@empresa.com',
  title: 'Convidar membro',
};

const esEs: typeof enUs = {
  cancelLabel: 'Cancelar',
  description: 'Ingresa un correo para invitar a un miembro del workspace.',
  emailLabel: 'Correo electrónico',
  inviteLabel: 'Invitar',
  placeholder: 'persona@empresa.com',
  title: 'Invitar miembro',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
