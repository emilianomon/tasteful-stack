import { app } from '@self/app';
import { updatePermissionProfilesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'The permission profile was updated.',
  method: 'patch',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/permission-profiles/{id}'),
  request: {
    body: {
      content: {
        'application/json': {
          schema: validation().helpers().ensureField(
            validation().tables().permissionProfiles().updatable().omit({
              workspaceId: true,
            }),
          ),
        },
      },
    },
    params: validation().object({
      id: validation().id(),
    }),
  },
  responses: {
    200: {
      content: {
        'application/json': {
          schema: validation().tables().permissionProfiles().selectable(),
        },
      },
      description: 'The permission profile was updated.',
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
    409: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'A permission profile with this name already exists.',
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
  const body = c.req.valid('json');
  const params = c.req.valid('param');

  const result = await updatePermissionProfilesApplication({
    ...body,
    id: params.id,
    workspaceId: workspace.id,
  });

  const response = c.json(result, 200);

  return response;
});

export { handler as updatePermissionProfilesPlatformHandler };
