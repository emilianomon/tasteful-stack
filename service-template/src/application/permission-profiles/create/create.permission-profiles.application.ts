import { PermissionProfilesTable } from '@self/database';
import { ConflictException } from '@self/exceptions';
import { PermissionProfilesRepository } from '@self/repositories';
import { Selectable } from 'kysely';
import { DatabaseError } from 'pg';

type Params = {
  description?: string | null;
  name: string;
  permissions: Array<PermissionProfilesTable.Permission>;
  workspaceId: string;
};

export const createPermissionProfilesApplication = async (params: Params) => {
  let result: Selectable<PermissionProfilesTable.Schema>;

  try {
    result = await PermissionProfilesRepository.insert({
      description: params.description ?? null,
      name: params.name,
      permissions: params.permissions,
      workspaceId: params.workspaceId,
    })
      .returningAll()
      .executeTakeFirstOrThrow();
  } catch (error) {
    if(error instanceof DatabaseError && error.code === '23505') {
      throw new ConflictException({
        feedback: {
          enUs: 'A permission profile with this name already exists.',
          esEs: 'Ya existe un perfil de permisos con este nombre.',
          ptBr: 'Já existe um perfil de permissões com este nome.',
        },
        message: 'A permission profile with this name already exists.',
      });
    }

    throw error;
  }

  return result;
};
