import { QueryOptions, Repository } from '@self/abstractions';
import { connection, UsersTable } from '@self/database';
import { BadImplementationException } from '@self/exceptions';
import { Selectable, Updateable } from 'kysely';

class UsersRepository extends Repository<'users'> {
  constructor() {
    super({
      table: 'users',
    });
  }

  public update(toSet: Updateable<UsersTable.Schema>, options: QueryOptions = {}) {
    const query = (options.transaction || connection)
      .updateTable('users')
      .set(toSet);

    return query;
  }

  public selectById(id: string, options?: QueryOptions) {
    const query = this.select(options)
      .where('users.id', '=', id);

    return query;
  }

  public selectByEmail(email: string, options?: QueryOptions) {
    const query = this.select(options)
      .selectAll('users')
      .where('users.email', '=', email);

    return query;
  }

  public ensureTypes(value: unknown): Selectable<UsersTable.Schema> {
    const invalid = () => {
      const exception = new BadImplementationException({
        ctaType: 'support-contact',
        feedback: {
          enUs: 'The cached user data is invalid.',
          esEs: 'Los datos del usuario en caché no son válidos.',
          ptBr: 'Os dados do usuário em cache são inválidos.',
        },
        message: 'Invalid cached user data.',
      });

      return exception;
    };

    if(typeof value !== 'object' || value === null
      || !('id' in value) || typeof value.id !== 'string'
      || !('email' in value) || typeof value.email !== 'string'
      || !('emailStatus' in value) || (value.emailStatus !== 'pending' && value.emailStatus !== 'verified')
      || !('name' in value) || (value.name !== null && typeof value.name !== 'string')
      || !('picture' in value) || (value.picture !== null && typeof value.picture !== 'string')
      || !('createdAt' in value)
      || !('updatedAt' in value)
      || !('lastAuthenticationAt' in value)) {
      throw invalid();
    }

    const decodeDate = (input: unknown): Date => {
      if(!(input instanceof Date) && typeof input !== 'string') {
        throw invalid();
      }

      const date = new Date(input);

      if(Number.isNaN(date.getTime())) {
        throw invalid();
      }

      return date;
    };

    const result: Selectable<UsersTable.Schema> = {
      createdAt: decodeDate(value.createdAt),
      email: value.email,
      emailStatus: value.emailStatus,
      id: value.id,
      lastAuthenticationAt: value.lastAuthenticationAt === null
        ? null
        : decodeDate(value.lastAuthenticationAt),
      name: value.name,
      picture: value.picture,
      updatedAt: decodeDate(value.updatedAt),
    };

    return result;
  }

  public touchLastAuthenticationAt(params: {
    id: string;
    lastAuthenticationAt: Date;
  }, options?: QueryOptions) {
    const query = this.update({
      lastAuthenticationAt: params.lastAuthenticationAt,
    }, options)
      .where('users.id', '=', params.id);

    return query;
  }
}

const repository = new UsersRepository();

export { repository as UsersRepository };
