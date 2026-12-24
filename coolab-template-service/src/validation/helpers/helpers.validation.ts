import {
  EntityTable,
  NonRemovableEntityTable,
  WeakEntityTable,
} from '@self/types';
import { Selectable } from 'kysely';
import { z } from 'zod';

import { datetime } from '../datetime';
import { id } from '../id';

type ToExclude = {
  createdAt: ReturnType<typeof datetime>;
  id: z.ZodUUID;
  updatedAt: ReturnType<typeof datetime>;
};

type ToExcludeWeak = {
  createdAt: ReturnType<typeof datetime>;
  updatedAt: ReturnType<typeof datetime>;
};

type ToExcludeNonRemovable = ToExclude & {
  isRemoved: z.ZodBoolean;
};

const ensureField = <T extends z.ZodRawShape>(schema: z.ZodObject<T>) => {
  const refined = schema.refine(value => {
    const values = Object.values(value);
    const result = values.some(item => item !== undefined);

    return result;
  }, 'At least one field must be defined.');

  return refined;
};

const entity = () => {
  const result = z.object({
    createdAt: datetime(),
    id: id(),
    updatedAt: datetime(),
  }) satisfies z.ZodType<Selectable<EntityTable>>;

  return result;
};

const weakEntity = () => {
  const result = z.object({
    createdAt: datetime(),
    updatedAt: datetime(),
  }) satisfies z.ZodType<Selectable<WeakEntityTable>>;

  return result;
};

const nonRemovableEntity = () => {
  const result = z.object({
    createdAt: datetime(),
    id: id(),
    isRemoved: z.boolean(),
    updatedAt: datetime(),
  }) satisfies z.ZodType<Selectable<EntityTable & NonRemovableEntityTable>>;

  return result;
};

const insertable = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T & ToExclude>,
) => {
  const result = schema.omit({
    createdAt: true,
    id: true,
    updatedAt: true,
  });

  return result;
};

const updatable = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T & ToExclude>,
) => {
  const result = insertable(schema).partial();

  return result;
};

const weakInsertable = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T & ToExcludeWeak>,
) => {
  const result = schema.omit({
    createdAt: true,
    updatedAt: true,
  });

  return result;
};

const weakUpdatable = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T & ToExcludeWeak>,
) => {
  const result = weakInsertable(schema).partial();

  return result;
};

const nonRemovableInsertable = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T & ToExcludeNonRemovable>,
) => {
  const result = schema.omit({
    createdAt: true,
    id: true,
    isRemoved: true,
    updatedAt: true,
  });

  return result;
};

const nonRemovableUpdatable = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T & ToExcludeNonRemovable>,
) => {
  const result = nonRemovableInsertable(schema).partial();

  return result;
};

const queryArray = <TSchema extends z.ZodType>(schema: TSchema) => {
  const result = z.union([
    z.array(schema),
    schema,
  ]).default([]).transform(value => {
    if(Array.isArray(value)) return value;

    return [value];
  });

  return result;
};

const table = () => ({
  entity,
  insertable,
  nonRemovableEntity,
  nonRemovableInsertable,
  nonRemovableUpdatable,
  updatable,
  weakEntity,
  weakInsertable,
  weakUpdatable,
});

export const helpers = () => ({
  ensureField,
  queryArray,
  table,
});
