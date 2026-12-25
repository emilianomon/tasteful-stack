import { WorkspaceUserPermissionProfilesTable } from '@self/database';
import { InferFromValidation, SelectableTableSchema } from '@self/types';
import { z } from 'zod';

import { helpers } from '../../helpers';
import { id } from '../../id';

type Selectable = SelectableTableSchema<WorkspaceUserPermissionProfilesTable.Schema>;

const selectable = () => {
  const schema = helpers().table().weakEntity().extend({
    permissionProfileId: id(),
    userId: id(),
    workspaceId: id(),
  }) satisfies z.ZodType<Selectable>;

  return schema;
};

const insertable = () => {
  const schema = helpers().table().weakInsertable(selectable());

  return schema;
};

const updatable = () => {
  const schema = helpers().table().weakUpdatable(selectable());

  return schema;
};

export type SelectableWorkspaceUserPermissionProfile = InferFromValidation<ReturnType<typeof selectable>>;
export type InsertableWorkspaceUserPermissionProfile = InferFromValidation<ReturnType<typeof insertable>>;
export type UpdatableWorkspaceUserPermissionProfile = InferFromValidation<ReturnType<typeof updatable>>;

export const workspaceUserPermissionProfiles = () => ({
  insertable,
  selectable,
  updatable,
});
