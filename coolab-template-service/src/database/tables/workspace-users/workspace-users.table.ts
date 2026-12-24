import { WeakEntityTable } from '@self/types';

export namespace WorkspaceUsersTable {
  export type Schema = WeakEntityTable & {
    isAdmin: boolean;
    isOwner: boolean;
    userId: string;
    workspaceId: string;
  };
}
