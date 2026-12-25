import { EntityTable } from '@self/types';

export namespace PermissionProfilesTable {
  export type Schema = EntityTable & {
    description: string | null;
    name: string;
    permissions: Array<Permission>;
    workspaceId: string;
  };

  export type Permission =
    | 'workspace:manage'
    | 'workspace:members:manage'
    | 'workspace:members:read'
    | 'workspace:permission-profiles:manage'
    | 'workspace:permission-profiles:read';
}
