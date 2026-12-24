import { NotFoundException } from '@self/exceptions';
import { PermissionProfilesRepository } from '@self/repositories';

type Params = {
  id: string;
  workspaceId: string;
};

export const removePermissionProfilesApplication = async (params: Params) => {
  const result = await PermissionProfilesRepository.delete()
    .where('permissionProfiles.id', '=', params.id)
    .where('permissionProfiles.workspaceId', '=', params.workspaceId)
    .returning('permissionProfiles.id')
    .executeTakeFirst();

  if(!result) {
    throw new NotFoundException({
      feedback: {
        enUs: 'The permission profile was not found.',
        esEs: 'El perfil de permisos no fue encontrado.',
        ptBr: 'O perfil de permissões não foi encontrado.',
      },
      message: 'The permission profile was not found.',
    });
  }
};
