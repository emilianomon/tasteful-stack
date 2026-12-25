import { WorkspacesRepository } from '@self/repositories';
import { WorkspacesService } from '@self/services';
import { Pagination } from '@self/types';
import { SelectableWorkspace } from '@self/validation/tables/workspaces';
import { jsonObjectFrom } from 'kysely/helpers/postgres';

type Params = {
  pagination: Pagination;
  userId: string;
};

type Workspace = SelectableWorkspace & {
  isAdmin: boolean;
  isOwner: boolean;
};

type Result = Array<Workspace>;

export const retrieveMultipleWorkspacesApplication = async (params: Params): Promise<Result> => {
  const { limit, page } = params.pagination;

  const workspaces = await WorkspacesRepository.select()
    .innerJoin('workspaceUsers', 'workspaces.id', 'workspaceUsers.workspaceId')
    .where('workspaceUsers.userId', '=', params.userId)
    .selectAll('workspaces')
    .select(expression => {
      const membership = jsonObjectFrom(expression.selectFrom('workspaceUsers as membership')
        .selectAll('membership')
        .whereRef('membership.workspaceId', '=', 'workspaces.id')
        .where('membership.userId', '=', params.userId))
        .$notNull()
        .as('membership');

      return membership;
    })
    .orderBy('workspaces.createdAt', 'asc')
    .limit(limit)
    .offset((page - 1) * limit)
    .execute();

  const rows = workspaces.map(workspace => {
    const { membership, ...row } = workspace;
    const mapped = {
      ...row,
      isAdmin: membership.isAdmin,
      isOwner: membership.isOwner,
    };

    return mapped;
  });

  const mapped = await WorkspacesService.ensurePicturesUrl(rows);

  return mapped;
};
