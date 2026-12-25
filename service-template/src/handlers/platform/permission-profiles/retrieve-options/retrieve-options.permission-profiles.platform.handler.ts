import { app } from '@self/app';
import { workspacePermissions } from '@self/consts';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'The available workspace permissions.',
  method: 'get',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/permission-profiles/options'),
  responses: {
    200: {
      content: {
        'application/json': {
          schema: validation().object({
            permissions: validation().tables().permissionProfiles().permissions(),
          }),
        },
      },
      description: 'The available workspace permissions.',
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
    permissions: [
      'workspace:permission-profiles:read',
      'workspace:permission-profiles:manage',
    ],
  });

  const response = c.json({ permissions: workspacePermissions }, 200);

  return response;
});

export { handler as retrieveOptionsPermissionProfilesPlatformHandler };
