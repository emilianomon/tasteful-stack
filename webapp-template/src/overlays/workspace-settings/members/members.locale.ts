import type { Locale } from '@self/types';

const enUs = {
  actionsHeader: 'Actions',
  editUserLabel: 'Edit user',
  emailHeader: 'Email',
  inviteLabel: 'Invite',
  memberActionsLabel: 'Member actions',
  memberHeader: 'Member',
  nameHeader: 'Name',
  noMembersLabel: 'No members found.',
  removeUserLabel: 'Remove user',
  role(value: string) {
    const label = ({
      admin: 'Admin',
      member: 'Member',
      owner: 'Owner',
    })[value] ?? value;
    return label;
  },
  roleHeader: 'Role',
  statusActiveLabel: 'Active',
  statusHeader: 'Status',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  actionsHeader: 'Ações',
  editUserLabel: 'Editar usuário',
  emailHeader: 'Email',
  inviteLabel: 'Convidar',
  memberActionsLabel: 'Ações do membro',
  memberHeader: 'Membro',
  nameHeader: 'Nome',
  noMembersLabel: 'Nenhum membro encontrado.',
  removeUserLabel: 'Remover usuário',
  role(value: string) {
    const label = ({
      admin: 'Administrador',
      member: 'Membro',
      owner: 'Proprietário',
    })[value] ?? value;
    return label;
  },
  roleHeader: 'Função',
  statusActiveLabel: 'Ativo',
  statusHeader: 'Status',
};

const esEs: typeof enUs = {
  actionsHeader: 'Acciones',
  editUserLabel: 'Editar usuario',
  emailHeader: 'Correo electrónico',
  inviteLabel: 'Invitar',
  memberActionsLabel: 'Acciones del miembro',
  memberHeader: 'Miembro',
  nameHeader: 'Nombre',
  noMembersLabel: 'No se encontraron miembros.',
  removeUserLabel: 'Eliminar usuario',
  role(value: string) {
    const label = ({
      admin: 'Administrador',
      member: 'Miembro',
      owner: 'Propietario',
    })[value] ?? value;
    return label;
  },
  roleHeader: 'Rol',
  statusActiveLabel: 'Activo',
  statusHeader: 'Estado',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
