import type { Locale } from '@self/types';

const enUs = {
  actionsLabel: 'Actions',
  ariaLabel: 'Command menu',
  emptyLabel: 'No results found.',
  items: {
    accountSettings: { description: 'Adjust theme and language', label: 'Account settings' },
    addWorkspace: { description: 'Create a mocked workspace', label: 'Add workspace' },
    home: { description: 'Navigate to the home page', label: 'Home' },
    inviteMember: { description: 'Invite a member to this workspace', label: 'Invite member' },
    language: { description: 'Cycle the app language', label: 'Language' },
    profile: { description: 'Edit your profile', label: 'Profile' },
    sidebar: { description: 'Show or hide the side menu', label: 'Toggle side menu' },
    theme: { description: 'Switch between light and dark themes', label: 'Toggle theme' },
    usage: { description: 'Navigate to the usage page', label: 'Usage' },
    workspaceSettings: { description: 'Manage the selected workspace', label: 'Workspace settings' },
  },
  logoutDescription: 'Sign out of this account',
  logoutLabel: 'Log out',
  placeholder: 'Search commands and shortcuts...',
  sessionLabel: 'Session',
  switchDescription(name: string) {
    const label = `Switch to ${name}`;
    return label;
  },
  switchLabel: 'Switch workspace',
  workspacesLabel: 'Workspaces',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  actionsLabel: 'Ações',
  ariaLabel: 'Menu de comandos',
  emptyLabel: 'Nenhum resultado encontrado.',
  items: {
    accountSettings: { description: 'Ajustar tema e idioma', label: 'Configurações da conta' },
    addWorkspace: { description: 'Criar um workspace simulado', label: 'Adicionar workspace' },
    home: { description: 'Navegar para a página inicial', label: 'Início' },
    inviteMember: { description: 'Convidar um membro para este workspace', label: 'Convidar membro' },
    language: { description: 'Alternar o idioma do aplicativo', label: 'Idioma' },
    profile: { description: 'Editar seu perfil', label: 'Perfil' },
    sidebar: { description: 'Mostrar ou ocultar o menu lateral', label: 'Alternar menu lateral' },
    theme: { description: 'Alternar entre os temas claro e escuro', label: 'Alternar tema' },
    usage: { description: 'Navegar para a página de uso', label: 'Uso' },
    workspaceSettings: { description: 'Gerenciar o workspace selecionado', label: 'Configurações do workspace' },
  },
  logoutDescription: 'Sair desta conta',
  logoutLabel: 'Sair',
  placeholder: 'Buscar comandos e atalhos...',
  sessionLabel: 'Sessão',
  switchDescription(name: string) {
    const label = `Trocar para ${name}`;
    return label;
  },
  switchLabel: 'Trocar workspace',
  workspacesLabel: 'Workspaces',
};

const esEs: typeof enUs = {
  actionsLabel: 'Acciones',
  ariaLabel: 'Menú de comandos',
  emptyLabel: 'No se encontraron resultados.',
  items: {
    accountSettings: { description: 'Ajustar tema y idioma', label: 'Configuración de la cuenta' },
    addWorkspace: { description: 'Crear un workspace simulado', label: 'Agregar workspace' },
    home: { description: 'Navegar a la página de inicio', label: 'Inicio' },
    inviteMember: { description: 'Invitar a un miembro a este workspace', label: 'Invitar miembro' },
    language: { description: 'Alternar el idioma de la aplicación', label: 'Idioma' },
    profile: { description: 'Editar tu perfil', label: 'Perfil' },
    sidebar: { description: 'Mostrar u ocultar el menú lateral', label: 'Alternar menú lateral' },
    theme: { description: 'Alternar entre temas claro y oscuro', label: 'Alternar tema' },
    usage: { description: 'Navegar a la página de uso', label: 'Uso' },
    workspaceSettings: { description: 'Administrar el workspace seleccionado', label: 'Configuración del workspace' },
  },
  logoutDescription: 'Cerrar sesión en esta cuenta',
  logoutLabel: 'Cerrar sesión',
  placeholder: 'Buscar comandos y atajos...',
  sessionLabel: 'Sesión',
  switchDescription(name: string) {
    const label = `Cambiar a ${name}`;
    return label;
  },
  switchLabel: 'Cambiar workspace',
  workspacesLabel: 'Workspaces',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
