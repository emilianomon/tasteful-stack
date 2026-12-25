import { Repository } from '@self/abstractions';

class WorkspaceUserPermissionProfilesRepository extends Repository<'workspaceUserPermissionProfiles'> {
  constructor() {
    super({
      table: 'workspaceUserPermissionProfiles',
    });
  }
}

const repository = new WorkspaceUserPermissionProfilesRepository();

export { repository as WorkspaceUserPermissionProfilesRepository };
