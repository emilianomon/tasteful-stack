import {
  connection,
  DataBaseSchema,
  getReadConnection,
} from '@self/database';
import { Insertable, Transaction } from 'kysely';

export type QueryOptions = {
  transaction?: Transaction<DataBaseSchema>;
  forceWriteConnection?: boolean;
  includeRemoved?: boolean;
};

export abstract class Repository<T extends keyof DataBaseSchema> {
  private table: T;

  constructor(params: {
    table: T;
  }) {
    this.table = params.table;
  }

  public insert(
    toSet: Insertable<DataBaseSchema[T]> | Array<Insertable<DataBaseSchema[T]>>,
    options: QueryOptions = {},
  ) {
    const query = (options.transaction || connection)
      .insertInto<T>(this.table)
      .values(toSet);

    return query;
  }

  public select(options: QueryOptions = {}) {
    if(options.transaction) {
      const query = options.transaction.selectFrom(this.table);

      return query;
    }

    if(options.forceWriteConnection) {
      const query = connection.selectFrom(this.table);

      return query;
    }

    const query = getReadConnection().selectFrom(this.table);

    return query;
  }

  public delete(options: QueryOptions = {}) {
    const query = (options.transaction || connection).deleteFrom(this.table);

    return query;
  }
}
