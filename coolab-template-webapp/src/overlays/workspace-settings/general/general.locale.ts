import type { Locale } from '@self/types';

const enUs = {
  choosePictureLabel: 'Choose workspace picture',
  createLabel: 'Create',
  nameLabel: 'Name',
  newWorkspacePlaceholder: 'New workspace',
  noFileChosen: 'No file chosen',
  pictureLabel: 'Picture',
  removePictureLabel: 'Remove workspace picture',
  saveLabel: 'Save',
  workspaceNameLabel: 'Workspace name',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  choosePictureLabel: 'Escolher imagem do workspace',
  createLabel: 'Criar',
  nameLabel: 'Nome',
  newWorkspacePlaceholder: 'Novo workspace',
  noFileChosen: 'Nenhum arquivo escolhido',
  pictureLabel: 'Imagem',
  removePictureLabel: 'Remover imagem do workspace',
  saveLabel: 'Salvar',
  workspaceNameLabel: 'Nome do workspace',
};

const esEs: typeof enUs = {
  choosePictureLabel: 'Elegir imagen del workspace',
  createLabel: 'Crear',
  nameLabel: 'Nombre',
  newWorkspacePlaceholder: 'Nuevo workspace',
  noFileChosen: 'Ningún archivo seleccionado',
  pictureLabel: 'Imagen',
  removePictureLabel: 'Eliminar imagen del workspace',
  saveLabel: 'Guardar',
  workspaceNameLabel: 'Nombre del workspace',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
