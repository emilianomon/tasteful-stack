import { connection } from '@self/database';
import {
  ForbiddenException,
  NotFoundException,
  PreconditionFailedException,
} from '@self/exceptions';
import { WorkspaceUsersRepository } from '@self/repositories';

type Params = {
  actorIsAdmin: boolean;
  userId: string;
  workspaceId: string;
};

export const removeUsersWorkspacesApplication = async (params: Params) => {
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
          enUs: 'Workspace owners cannot be deleted.',
          esEs: 'Los propietarios del workspace no pueden ser eliminados.',
          ptBr: 'Proprietários do espaço de trabalho não podem ser excluídos.',
        },
        message: 'Workspace owners cannot be deleted.',
      });
    }

    if(workspaceUser.isAdmin && !params.actorIsAdmin) {
      throw new ForbiddenException({
        feedback: {
          enUs: 'Only workspace admins can remove another admin.',
          esEs: 'Solo los administradores del workspace pueden eliminar a otro administrador.',
          ptBr: 'Somente administradores do espaço de trabalho podem remover outro administrador.',
        },
        message: 'Workspace admin access is required.',
      });
    }

    const removed = await WorkspaceUsersRepository.delete({ transaction })
      .where('workspaceId', '=', params.workspaceId)
      .where('userId', '=', params.userId)
      .returningAll()
      .executeTakeFirstOrThrow();

    return removed;
  });

  return result;
};
