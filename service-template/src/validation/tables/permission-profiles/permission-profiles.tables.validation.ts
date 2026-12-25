import { workspacePermissions } from '@self/consts';
import { PermissionProfilesTable } from '@self/database';
import { InferFromValidation, SelectableTableSchema } from '@self/types';
import { z } from 'zod';

import { helpers } from '../../helpers';
import { id } from '../../id';

type Selectable = SelectableTableSchema<PermissionProfilesTable.Schema>;

const permissions = () => {
  const schema = z.array(z.enum(workspacePermissions)
    .describe('A workspace permission.')).refine(value => {
    const unique = new Set(value);
    const valid = unique.size === value.length;

    return valid;
  }, 'Permissions must be unique.');

  return schema;
};

const summary = () => {
  const schema = z.object({
    id: id(),
    name: z.string().trim().min(1).max(120),
    permissions: permissions(),
  });

  return schema;
};

const selectable = () => {
  const schema = helpers().table().entity().extend({
    description: z.string().max(1000).nullable(),
    name: z.string().trim().min(1).max(120),
    permissions: permissions(),
    workspaceId: id(),
  }) satisfies z.ZodType<Selectable>;

  return schema;
};

const insertable = () => {
  const schema = helpers().table().insertable(selectable()).extend({
    description: z.string().max(1000).nullable().optional(),
  });

  return schema;
};

const updatable = () => {
  const schema = helpers().table().updatable(selectable());

  return schema;
};

export type SelectablePermissionProfile = InferFromValidation<ReturnType<typeof selectable>>;
export type InsertablePermissionProfile = InferFromValidation<ReturnType<typeof insertable>>;
export type UpdatablePermissionProfile = InferFromValidation<ReturnType<typeof updatable>>;

export const permissionProfiles = () => ({
  insertable,
  permissions,
  selectable,
  summary,
  updatable,
});
