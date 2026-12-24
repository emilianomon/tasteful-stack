import { NotFoundException } from '@self/exceptions';
import { WorkspacesRepository } from '@self/repositories';
import { WorkspacesService } from '@self/services';

type Params = {
  id: string;
  name?: string;
  picture?: string | null;
};

export const updateWorkspacesApplication = async (params: Params) => {
  const { id, picture: receivedPicture, ...rest } = params;

  const workspace = await WorkspacesRepository.selectById(id)
    .selectAll('workspaces')
    .executeTakeFirst();

  if(!workspace) {
    throw new NotFoundException({
      feedback: {
        enUs: 'The workspace was not found.',
        esEs: 'El workspace no fue encontrado.',
        ptBr: 'O workspace não foi encontrado.',
      },
      message: 'The workspace was not found.',
    });
  }

  let picture = workspace.picture;
  const hasChangedPicture = receivedPicture !== undefined && receivedPicture !== workspace.picture;

  if(receivedPicture && hasChangedPicture) {
    picture = await WorkspacesService.copyPicture(receivedPicture);
  }

  if(receivedPicture === null && hasChangedPicture) {
    picture = null;
  }

  const toUpdate = {
    ...rest,
    ...(hasChangedPicture ? { picture } : {}),
  };

  const result = await WorkspacesRepository.update(toUpdate)
    .where('id', '=', id)
    .returningAll()
    .executeTakeFirst();

  if(!result) {
    throw new NotFoundException({
      feedback: {
        enUs: 'The workspace was not found.',
        esEs: 'El workspace no fue encontrado.',
        ptBr: 'O workspace não foi encontrado.',
      },
      message: 'The workspace was not found.',
    });
  }

  if(hasChangedPicture && workspace.picture) {
    await WorkspacesService.deletePicture(workspace.picture);
  }

  const mapped = await WorkspacesService.ensurePictureUrl(result);

  return mapped;
};
