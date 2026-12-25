import { WorkspacesTable } from '@self/database';
import { InferFromValidation, SelectableTableSchema } from '@self/types';
import { z } from 'zod';

import { helpers } from '../../helpers';

type Selectable = SelectableTableSchema<WorkspacesTable.Schema>;

const selectable = () => {
  const result = helpers().table().entity().extend({
    name: z.string().min(1).max(120)
      .describe('The workspace name.'),
    picture: z.string().nullable()
      .describe('The workspace picture path.'),
  }) satisfies z.ZodType<Selectable>;

  return result;
};

const insertable = () => {
  const result = helpers().table().insertable(selectable());

  return result;
};

const updatable = () => {
  const result = helpers().table().updatable(selectable())
    .partial();

  return result;
};

export type SelectableWorkspace = InferFromValidation<ReturnType<typeof selectable>>;
export type InsertableWorkspace = InferFromValidation<ReturnType<typeof insertable>>;
export type UpdatableWorkspace = InferFromValidation<ReturnType<typeof updatable>>;

export const workspaces = () => ({
  insertable,
  selectable,
  updatable,
});
