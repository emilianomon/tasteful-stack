import type { Locale } from '@self/types';

const enUs = {
  addTitle: 'Add workspace',
  description: 'Manage this mocked workspace and its members.',
  generalTab: 'General',
  membersTab: 'Members',
  settingsTitle: 'Workspace settings',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  addTitle: 'Adicionar workspace',
  description: 'Gerencie este workspace simulado e seus membros.',
  generalTab: 'Geral',
  membersTab: 'Membros',
  settingsTitle: 'Configurações do workspace',
};

const esEs: typeof enUs = {
  addTitle: 'Agregar workspace',
  description: 'Administra este workspace simulado y sus miembros.',
  generalTab: 'General',
  membersTab: 'Miembros',
  settingsTitle: 'Configuración del workspace',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
