import { app } from '@self/app';
import { removePermissionProfilesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'The permission profile was deleted.',
  method: 'delete',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/permission-profiles/{id}'),
  request: {
    params: validation().object({
      id: validation().id(),
    }),
  },
  responses: {
    204: {
      description: 'The permission profile was deleted.',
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
      description: 'The request is not authorized for this operation.',
    },
    404: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The permission profile was not found.',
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
  tags: ['Permission profiles'],
}), async c => {
  PlatformContext.checkPermissions({
    permissions: ['workspace:permission-profiles:manage'],
  });

  const workspace = PlatformContext.getWorkspace();
  const params = c.req.valid('param');

  await removePermissionProfilesApplication({
    id: params.id,
    workspaceId: workspace.id,
  });

  const response = c.body(null, 204);

  return response;
});

export { handler as removePermissionProfilesPlatformHandler };
