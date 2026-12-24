import { permissionProfiles } from './permission-profiles';
import { users } from './users';
import { workspaceUserPermissionProfiles } from './workspace-user-permission-profiles';
import { workspaceUsers } from './workspace-users';
import { workspaces } from './workspaces';

export const tables = () => ({
  permissionProfiles,
  users,
  workspaceUserPermissionProfiles,
  workspaceUsers,
  workspaces,
});
