import { WeakEntityTable } from '@self/types';

export namespace WorkspaceUserPermissionProfilesTable {
  export type Schema = WeakEntityTable & {
    permissionProfileId: string;
    userId: string;
    workspaceId: string;
  };
}
