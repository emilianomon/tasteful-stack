import { NotFoundException } from '@self/exceptions';
import { PermissionProfilesRepository, WorkspaceUsersRepository } from '@self/repositories';

type Params = {
  userId: string;
  workspaceId: string;
};

export const retrieveUsersWorkspacesApplication = async (params: Params) => {
  const workspaceUser = await WorkspaceUsersRepository.selectByWorkspaceIdAndUserId({
    userId: params.userId,
    workspaceId: params.workspaceId,
  }, { forceWriteConnection: true })
    .executeTakeFirst();

  if(!workspaceUser) {
    throw new NotFoundException({
      feedback: {
        enUs: 'The workspace user was not found.',
        esEs: 'El usuario del workspace no fue encontrado.',
        ptBr: 'O usuário do espaço de trabalho não foi encontrado.',
      },
      message: 'The workspace user was not found.',
    });
  }

  const mapped = {
    ...workspaceUser,
    permissionProfiles: workspaceUser.permissionProfiles.map(PermissionProfilesRepository.summarize),
    permissions: WorkspaceUsersRepository.getPermissions(workspaceUser),
  };

  return mapped;
};
