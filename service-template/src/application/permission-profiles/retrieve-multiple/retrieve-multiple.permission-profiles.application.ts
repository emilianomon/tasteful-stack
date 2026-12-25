import { PermissionProfilesRepository } from '@self/repositories';
import { Pagination } from '@self/types';

type Params = {
  pagination: Pagination;
  search?: string;
  workspaceId: string;
};

export const retrieveMultiplePermissionProfilesApplication = async (params: Params) => {
  const { limit, page } = params.pagination;
  const result = await PermissionProfilesRepository.select({ forceWriteConnection: true })
    .where('permissionProfiles.workspaceId', '=', params.workspaceId)
    .selectAll('permissionProfiles')
    .$if(Boolean(params.search), query => {
      const filtered = query.where('permissionProfiles.name', 'ilike', `%${params.search}%`);

      return filtered;
    })
    .orderBy('permissionProfiles.createdAt', 'asc')
    .orderBy('permissionProfiles.id', 'asc')
    .limit(limit)
    .offset((page - 1) * limit)
    .execute();

  return result;
};
