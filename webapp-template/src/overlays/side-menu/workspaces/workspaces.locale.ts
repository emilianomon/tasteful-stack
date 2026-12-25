import type { Locale } from '@self/types';

const enUs = {
  addWorkspaceLabel: 'Add workspace',
  settingsLabel: 'Settings',
  switchWorkspaceLabel: 'Switch Workspace',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  addWorkspaceLabel: 'Adicionar workspace',
  settingsLabel: 'Configurações',
  switchWorkspaceLabel: 'Trocar workspace',
};

const esEs: typeof enUs = {
  addWorkspaceLabel: 'Agregar workspace',
  settingsLabel: 'Configuración',
  switchWorkspaceLabel: 'Cambiar workspace',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
