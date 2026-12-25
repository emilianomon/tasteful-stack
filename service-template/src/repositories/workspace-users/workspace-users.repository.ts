import { QueryOptions, Repository } from '@self/abstractions';
import { defaultWorkspacePermissions, workspacePermissions } from '@self/consts';
import {
  connection,
  PermissionProfilesTable,
  WorkspaceUsersTable,
} from '@self/database';
import { Updateable } from 'kysely';
import { jsonArrayFrom } from 'kysely/helpers/postgres';

class WorkspaceUsersRepository extends Repository<'workspaceUsers'> {
  constructor() {
    super({
      table: 'workspaceUsers',
    });
  }

  public update(toSet: Updateable<WorkspaceUsersTable.Schema>, options: QueryOptions = {}) {
    const query = (options.transaction || connection)
      .updateTable('workspaceUsers')
      .set(toSet);

    return query;
  }

  public getPermissions(params: {
    isAdmin: boolean;
    permissionProfiles: Array<{ permissions: Array<PermissionProfilesTable.Permission> }>;
  }): Array<PermissionProfilesTable.Permission> {
    const permissions = params.isAdmin
      ? workspacePermissions
      : [
        ...defaultWorkspacePermissions,
        ...params.permissionProfiles.flatMap(profile => {
          const result = profile.permissions;

          return result;
        }),
      ];
    const result = [...new Set(permissions)].sort();

    return result;
  }

  public selectWithPermissionProfiles(options?: QueryOptions) {
    const query = this.select(options)
      .selectAll('workspaceUsers')
      .select(expression => {
        const profiles = expression
          .selectFrom('workspaceUserPermissionProfiles')
          .innerJoin('permissionProfiles', join => {
            const scopedJoin = join
              .onRef('permissionProfiles.id', '=', 'workspaceUserPermissionProfiles.permissionProfileId')
              .onRef('permissionProfiles.workspaceId', '=', 'workspaceUserPermissionProfiles.workspaceId');

            return scopedJoin;
          })
          .selectAll('permissionProfiles')
          .whereRef('workspaceUserPermissionProfiles.workspaceId', '=', 'workspaceUsers.workspaceId')
          .whereRef('workspaceUserPermissionProfiles.userId', '=', 'workspaceUsers.userId')
          .orderBy('permissionProfiles.name')
          .orderBy('permissionProfiles.id');
        const result = jsonArrayFrom(profiles).as('permissionProfiles');

        return result;
      });

    return query;
  }

  public selectByWorkspaceIdAndUserId(params: {
    userId: string;
    workspaceId: string;
  }, options?: QueryOptions) {
    const query = this.selectWithPermissionProfiles(options)
      .where('workspaceUsers.workspaceId', '=', params.workspaceId)
      .where('workspaceUsers.userId', '=', params.userId);

    return query;
  }
}

const repository = new WorkspaceUsersRepository();

export { repository as WorkspaceUsersRepository };
