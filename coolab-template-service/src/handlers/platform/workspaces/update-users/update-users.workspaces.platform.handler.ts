import { app } from '@self/app';
import { updateUsersWorkspacesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { ForbiddenException } from '@self/exceptions';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Updates a user in the current workspace.',
  method: 'patch',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/workspaces/{id}/users/{userId}'),
  request: {
    body: {
      content: {
        'application/json': {
          schema: validation().helpers().ensureField(validation().strictObject({
            isAdmin: validation().boolean().optional(),
            permissionProfileIds: validation().array(validation().id())
              .refine(ids => {
                const unique = new Set(ids).size === ids.length;

                return unique;
              }, 'Permission profile IDs must be unique.')
              .optional(),
          })),
        },
      },
    },
    params: validation().object({
      id: validation().literal('current'),
      userId: validation().id(),
    }),
  },
  responses: {
    200: {
      content: {
        'application/json': {
          schema: validation().tables().workspaceUsers().selectable().extend({
            permissionProfiles: validation().tables().permissionProfiles().summary().array(),
          }),
        },
      },
      description: 'The workspace user was updated.',
    },
    400: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The request is invalid.',
    },
    401: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The request is not authenticated.',
    },
    403: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The user is not authorized to update workspace users.',
    },
    404: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The workspace user was not found.',
    },
    412: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The workspace user cannot be updated.',
    },
    500: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'An unexpected error occurred.',
    },
  },
  tags: ['Workspaces'],
}), async c => {
  const workspace = PlatformContext.getWorkspace();
  const params = c.req.valid('param');
  const body = c.req.valid('json');

  PlatformContext.checkPermissions({ permissions: ['workspace:members:manage'] });

  if(body.isAdmin !== undefined && !workspace.isAdmin) {
    throw new ForbiddenException({
      feedback: {
        enUs: 'Only workspace admins can change admin status.',
        esEs: 'Solo los administradores del workspace pueden cambiar el estado de administrador.',
        ptBr: 'Somente administradores do espaço de trabalho podem alterar o status de administrador.',
      },
      message: 'Workspace admin access is required.',
    });
  }

  const result = await updateUsersWorkspacesApplication({
    isAdmin: body.isAdmin,
    permissionProfileIds: body.permissionProfileIds,
    userId: params.userId,
    workspaceId: workspace.id,
  });

  const response = c.json(result, 200);

  return response;
});

export { handler as updateUsersWorkspacesPlatformHandler };
