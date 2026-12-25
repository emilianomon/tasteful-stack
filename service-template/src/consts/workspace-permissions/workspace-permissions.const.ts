import { PermissionProfilesTable } from '@self/database/tables';

export const workspacePermissions: Array<PermissionProfilesTable.Permission> = [
  'workspace:manage',
  'workspace:members:manage',
  'workspace:members:read',
  'workspace:permission-profiles:manage',
  'workspace:permission-profiles:read',
];

export const defaultWorkspacePermissions: Array<PermissionProfilesTable.Permission> = [
  'workspace:members:read',
];
