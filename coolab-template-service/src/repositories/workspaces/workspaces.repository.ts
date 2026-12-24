import { QueryOptions, Repository } from '@self/abstractions';
import { connection, WorkspacesTable } from '@self/database';
import { Updateable } from 'kysely';
import { jsonArrayFrom, jsonObjectFrom } from 'kysely/helpers/postgres';

class WorkspacesRepository extends Repository<'workspaces'> {
  constructor() {
    super({
      table: 'workspaces',
    });
  }

  public update(toSet: Updateable<WorkspacesTable.Schema>, options: QueryOptions = {}) {
    const query = (options.transaction || connection)
      .updateTable('workspaces')
      .set(toSet);

    return query;
  }

  public selectById(id: string, options?: QueryOptions) {
    const query = this.select(options)
      .where('workspaces.id', '=', id);

    return query;
  }

  public selectAuthorization(params: {
    userId: string;
    workspaceId: string;
  }, options?: QueryOptions) {
    const query = this.select(options)
      .innerJoin('workspaceUsers', 'workspaceUsers.workspaceId', 'workspaces.id')
      .selectAll('workspaces')
      .select(expression => {
        const membership = expression
          .selectFrom('workspaceUsers as membership')
          .selectAll('membership')
          .select(membershipExpression => {
            const profiles = membershipExpression
              .selectFrom('workspaceUserPermissionProfiles')
              .innerJoin('permissionProfiles', join => {
                const scopedJoin = join
                  .onRef('permissionProfiles.id', '=', 'workspaceUserPermissionProfiles.permissionProfileId')
                  .onRef('permissionProfiles.workspaceId', '=', 'workspaceUserPermissionProfiles.workspaceId');

                return scopedJoin;
              })
              .selectAll('permissionProfiles')
              .whereRef('workspaceUserPermissionProfiles.workspaceId', '=', 'membership.workspaceId')
              .whereRef('workspaceUserPermissionProfiles.userId', '=', 'membership.userId')
              .orderBy('permissionProfiles.name')
              .orderBy('permissionProfiles.id');
            const result = jsonArrayFrom(profiles).as('permissionProfiles');

            return result;
          })
          .whereRef('membership.workspaceId', '=', 'workspaceUsers.workspaceId')
          .whereRef('membership.userId', '=', 'workspaceUsers.userId');
        const result = jsonObjectFrom(membership).as('membership');

        return result;
      })
      .where('workspaces.id', '=', params.workspaceId)
      .where('workspaceUsers.userId', '=', params.userId);

    return query;
  }
}

const repository = new WorkspacesRepository();

export { repository as WorkspacesRepository };
