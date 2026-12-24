import { WorkspaceUsersTable } from '@self/database';
import { InferFromValidation, SelectableTableSchema } from '@self/types';
import { z } from 'zod';

import { helpers } from '../../helpers';
import { id } from '../../id';

type Selectable = SelectableTableSchema<WorkspaceUsersTable.Schema>;

const selectable = () => {
  const schema = helpers().table().weakEntity().extend({
    isAdmin: z.boolean().describe('Whether the workspace member is an admin.'),
    isOwner: z.boolean().describe('Whether the workspace member is the owner.'),
    userId: id().describe('The user ID.'),
    workspaceId: id().describe('The workspace ID.'),
  }) satisfies z.ZodType<Selectable>;

  return schema;
};

const insertable = () => {
  const schema = helpers().table().weakInsertable(selectable());

  return schema;
};

const updatable = () => {
  const schema = z.object({
    isAdmin: z.boolean().optional(),
  });

  return schema;
};

export type SelectableWorkspaceUser = InferFromValidation<ReturnType<typeof selectable>>;
export type InsertableWorkspaceUser = InferFromValidation<ReturnType<typeof insertable>>;
export type UpdatableWorkspaceUser = InferFromValidation<ReturnType<typeof updatable>>;

export const workspaceUsers = () => ({
  insertable,
  selectable,
  updatable,
});
