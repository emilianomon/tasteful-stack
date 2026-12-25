import { PermissionProfilesTable } from '@self/database';
import { PermissionProfilesRepository, WorkspaceUsersRepository } from '@self/repositories';
import { UsersService } from '@self/services';
import { Pagination } from '@self/types';
import { SelectableUser } from '@self/validation/tables/users';
import { SelectableWorkspaceUser } from '@self/validation/tables/workspace-users';
import { jsonObjectFrom } from 'kysely/helpers/postgres';

type Params = {
  pagination: Pagination;
  workspaceId: string;
};

type PublicUser = Pick<SelectableUser,
  'createdAt'
  | 'email'
  | 'id'
  | 'name'
  | 'picture'
  | 'updatedAt'
>;

type WorkspaceUser = SelectableWorkspaceUser & {
  permissionProfiles: Array<{
    id: string;
    name: string;
    permissions: Array<PermissionProfilesTable.Permission>;
  }>;
  user: PublicUser;
};

type Result = Array<WorkspaceUser>;

export const retrieveMultipleUsersWorkspacesApplication = async (params: Params): Promise<Result> => {
  const { limit, page } = params.pagination;

  const workspaceUsers = await WorkspaceUsersRepository.selectWithPermissionProfiles({ forceWriteConnection: true })
    .where('workspaceUsers.workspaceId', '=', params.workspaceId)
    .select(expression => {
      const user = jsonObjectFrom(expression.selectFrom('users')
        .selectAll('users')
        .whereRef('users.id', '=', 'workspaceUsers.userId'))
        .$notNull()
        .as('user');

      return user;
    })
    .orderBy('workspaceUsers.createdAt', 'asc')
    .limit(limit)
    .offset((page - 1) * limit)
    .execute();

  const mapped = await Promise.all(workspaceUsers.map(async workspaceUser => {
    const user = await UsersService.ensurePictureUrl({
      createdAt: new Date(workspaceUser.user.createdAt),
      email: workspaceUser.user.email,
      id: workspaceUser.user.id,
      name: workspaceUser.user.name,
      picture: workspaceUser.user.picture,
      updatedAt: new Date(workspaceUser.user.updatedAt),
    });

    const result = {
      createdAt: workspaceUser.createdAt,
      isAdmin: workspaceUser.isAdmin,
      isOwner: workspaceUser.isOwner,
      permissionProfiles: workspaceUser.permissionProfiles.map(PermissionProfilesRepository.summarize),
      updatedAt: workspaceUser.updatedAt,
      user,
      userId: workspaceUser.userId,
      workspaceId: workspaceUser.workspaceId,
    };

    return result;
  }));

  return mapped;
};
