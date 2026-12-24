import { QueryOptions, Repository } from '@self/abstractions';
import { connection, PermissionProfilesTable } from '@self/database';
import { Selectable, Updateable } from 'kysely';

type Summary = Pick<Selectable<PermissionProfilesTable.Schema>,
  | 'id'
  | 'name'
  | 'permissions'
>;

class PermissionProfilesRepository extends Repository<'permissionProfiles'> {
  constructor() {
    super({
      table: 'permissionProfiles',
    });
  }

  public summarize(value: Summary): Summary {
    const result: Summary = {
      id: value.id,
      name: value.name,
      permissions: value.permissions,
    };

    return result;
  }

  public update(toSet: Updateable<PermissionProfilesTable.Schema>, options: QueryOptions = {}) {
    const query = (options.transaction || connection)
      .updateTable('permissionProfiles')
      .set(toSet);

    return query;
  }
}

const repository = new PermissionProfilesRepository();

export { repository as PermissionProfilesRepository };
