import { app } from '@self/app';
import { removeUsersWorkspacesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Removes a user from the current workspace.',
  method: 'delete',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/workspaces/{id}/users/{userId}'),
  request: {
    params: validation().object({
      id: validation().literal('current'),
      userId: validation().id(),
    }),
  },
  responses: {
    204: {
      description: 'The workspace user was removed.',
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
      description: 'The user is not authorized to remove workspace users.',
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
      description: 'The workspace user cannot be removed.',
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
  const user = PlatformContext.getUser();
  const workspace = PlatformContext.getWorkspace();
  const params = c.req.valid('param');
  const isSelfRemoval = params.userId === user.id;

  if(!isSelfRemoval) {
    PlatformContext.checkPermissions({ permissions: ['workspace:members:manage'] });
  }

  await removeUsersWorkspacesApplication({
    actorIsAdmin: workspace.isAdmin,
    userId: params.userId,
    workspaceId: workspace.id,
  });

  const response = c.body(null, 204);

  return response;
});

export { handler as removeUsersWorkspacesPlatformHandler };
