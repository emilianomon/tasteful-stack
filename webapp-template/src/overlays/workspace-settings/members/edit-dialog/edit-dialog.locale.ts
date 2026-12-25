import type { Locale } from '@self/types';

const enUs = {
  cancelLabel: 'Cancel',
  description: 'Update this member role.',
  emailLabel: 'Email',
  nameLabel: 'Name',
  role(value: string) {
    const label = ({
      admin: 'Admin',
      member: 'Member',
      owner: 'Owner',
    })[value] ?? value;
    return label;
  },
  roleLabel: 'Role',
  saveLabel: 'Save',
  title: 'Edit user',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  cancelLabel: 'Cancelar',
  description: 'Atualize a função deste membro.',
  emailLabel: 'Email',
  nameLabel: 'Nome',
  role(value: string) {
    const label = ({
      admin: 'Administrador',
      member: 'Membro',
      owner: 'Proprietário',
    })[value] ?? value;
    return label;
  },
  roleLabel: 'Função',
  saveLabel: 'Salvar',
  title: 'Editar usuário',
};

const esEs: typeof enUs = {
  cancelLabel: 'Cancelar',
  description: 'Actualiza el rol de este miembro.',
  emailLabel: 'Correo electrónico',
  nameLabel: 'Nombre',
  role(value: string) {
    const label = ({
      admin: 'Administrador',
      member: 'Miembro',
      owner: 'Propietario',
    })[value] ?? value;
    return label;
  },
  roleLabel: 'Rol',
  saveLabel: 'Guardar',
  title: 'Editar usuario',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
