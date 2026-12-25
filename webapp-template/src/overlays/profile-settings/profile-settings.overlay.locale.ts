import type { Locale } from '@self/types';

const enUs = {
  choosePictureLabel: 'Choose profile picture',
  description: 'Update how you appear across the workspace.',
  emailLabel: 'Email',
  nameLabel: 'Name',
  namePlaceholder: 'Your name',
  noFileChosen: 'No file chosen',
  pictureLabel: 'Picture',
  removePictureLabel: 'Remove profile picture',
  saveLabel: 'Save',
  title: 'Profile',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  choosePictureLabel: 'Escolher foto do perfil',
  description: 'Atualize como você aparece no workspace.',
  emailLabel: 'Email',
  nameLabel: 'Nome',
  namePlaceholder: 'Seu nome',
  noFileChosen: 'Nenhum arquivo escolhido',
  pictureLabel: 'Foto',
  removePictureLabel: 'Remover foto do perfil',
  saveLabel: 'Salvar',
  title: 'Perfil',
};

const esEs: typeof enUs = {
  choosePictureLabel: 'Elegir foto del perfil',
  description: 'Actualiza cómo apareces en el workspace.',
  emailLabel: 'Correo electrónico',
  nameLabel: 'Nombre',
  namePlaceholder: 'Tu nombre',
  noFileChosen: 'Ningún archivo seleccionado',
  pictureLabel: 'Foto',
  removePictureLabel: 'Eliminar foto del perfil',
  saveLabel: 'Guardar',
  title: 'Perfil',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: 'enUs' | 'ptBr' | 'esEs') {
  const selected = options[code];
  return selected;
}
