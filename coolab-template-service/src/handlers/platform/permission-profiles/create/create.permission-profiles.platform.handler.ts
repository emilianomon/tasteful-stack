import { app } from '@self/app';
import { createPermissionProfilesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'The permission profile was created.',
  method: 'post',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/permission-profiles'),
  request: {
    body: {
      content: {
        'application/json': {
          schema: validation().tables().permissionProfiles().insertable().omit({
            workspaceId: true,
          }),
        },
      },
    },
  },
  responses: {
    201: {
      content: {
        'application/json': {
          schema: validation().tables().permissionProfiles().selectable(),
        },
      },
      description: 'The permission profile was created.',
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

  const result = await createPermissionProfilesApplication({
    ...body,
    workspaceId: workspace.id,
  });

  const response = c.json(result, 201);

  return response;
});

export { handler as createPermissionProfilesPlatformHandler };
