import { PermissionProfilesTable } from '@self/database';
import { ConflictException, NotFoundException } from '@self/exceptions';
import { PermissionProfilesRepository } from '@self/repositories';
import { Selectable } from 'kysely';
import { DatabaseError } from 'pg';

type Params = {
  description?: string | null;
  id: string;
  name?: string;
  permissions?: Array<PermissionProfilesTable.Permission>;
  workspaceId: string;
};

export const updatePermissionProfilesApplication = async (params: Params) => {
  let result: Selectable<PermissionProfilesTable.Schema> | undefined;

  try {
    result = await PermissionProfilesRepository.update({
      description: params.description,
      name: params.name,
      permissions: params.permissions,
    })
      .where('permissionProfiles.id', '=', params.id)
      .where('permissionProfiles.workspaceId', '=', params.workspaceId)
      .returningAll()
      .executeTakeFirst();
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

  if(!result) {
    throw new NotFoundException({
      feedback: {
        enUs: 'The permission profile was not found.',
        esEs: 'El perfil de permisos no fue encontrado.',
        ptBr: 'O perfil de permissões não foi encontrado.',
      },
      message: 'The permission profile was not found.',
    });
  }

  return result;
};
