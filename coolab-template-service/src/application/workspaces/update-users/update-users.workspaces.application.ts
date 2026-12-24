import { connection } from '@self/database';
import { NotFoundException, PreconditionFailedException } from '@self/exceptions';
import {
  PermissionProfilesRepository,
  WorkspaceUserPermissionProfilesRepository,
  WorkspaceUsersRepository,
} from '@self/repositories';

type Params = {
  isAdmin?: boolean;
  permissionProfileIds?: Array<string>;
  userId: string;
  workspaceId: string;
};

export const updateUsersWorkspacesApplication = async (params: Params) => {
  const result = await connection.transaction().execute(async transaction => {
    const workspaceUser = await WorkspaceUsersRepository.selectByWorkspaceIdAndUserId({
      userId: params.userId,
      workspaceId: params.workspaceId,
    }, { transaction })
      .forUpdate('workspaceUsers')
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

    if(workspaceUser.isOwner) {
      throw new PreconditionFailedException({
        feedback: {
          enUs: 'Workspace owners cannot be updated.',
          esEs: 'Los propietarios del workspace no pueden ser actualizados.',
          ptBr: 'Proprietários do espaço de trabalho não podem ser atualizados.',
        },
        message: 'Workspace owners cannot be updated.',
      });
    }

    const { permissionProfileIds } = params;

    if(permissionProfileIds?.length) {
      const profiles = await PermissionProfilesRepository.select({ transaction })
        .where('workspaceId', '=', params.workspaceId)
        .where('id', 'in', permissionProfileIds)
        .selectAll('permissionProfiles')
        .forKeyShare()
        .execute();

      if(profiles.length !== permissionProfileIds.length) {
        throw new NotFoundException({
          feedback: {
            enUs: 'One or more workspace permission profiles were not found.',
            esEs: 'No se encontraron uno o más perfiles de permisos del workspace.',
            ptBr: 'Um ou mais perfis de permissão do espaço de trabalho não foram encontrados.',
          },
          message: 'Workspace permission profiles were not found.',
        });
      }
    }

    await WorkspaceUsersRepository.update({
      ...(params.isAdmin !== undefined ? { isAdmin: params.isAdmin } : {}),
      updatedAt: new Date(),
    }, { transaction })
      .where('workspaceId', '=', params.workspaceId)
      .where('userId', '=', params.userId)
      .executeTakeFirstOrThrow();

    if(permissionProfileIds !== undefined) {
      await WorkspaceUserPermissionProfilesRepository.delete({ transaction })
        .where('workspaceId', '=', params.workspaceId)
        .where('userId', '=', params.userId)
        .execute();

      if(permissionProfileIds.length) {
        await WorkspaceUserPermissionProfilesRepository.insert(permissionProfileIds.map(permissionProfileId => {
          const assignment = {
            permissionProfileId,
            userId: params.userId,
            workspaceId: params.workspaceId,
          };

          return assignment;
        }), { transaction })
          .execute();
      }
    }

    const updated = await WorkspaceUsersRepository.selectByWorkspaceIdAndUserId({
      userId: params.userId,
      workspaceId: params.workspaceId,
    }, { transaction })
      .executeTakeFirstOrThrow();

    const mapped = {
      ...updated,
      permissionProfiles: updated.permissionProfiles.map(PermissionProfilesRepository.summarize),
    };

    return mapped;
  });

  return result;
};
