import { app } from '@self/app';
import { retrieveMultiplePermissionProfilesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'The workspace permission profiles.',
  method: 'get',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/permission-profiles'),
  request: {
    query: validation().object({
      pageNumber: validation().pageNumber(),
      pageSize: validation().pageSize(),
      search: validation().string().trim().max(120).optional(),
    }),
  },
  responses: {
    200: {
      content: {
        'application/json': {
          schema: validation().tables().permissionProfiles().selectable().array(),
        },
      },
      description: 'The workspace permission profiles.',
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

  const workspace = PlatformContext.getWorkspace();
  const query = c.req.valid('query');

  const result = await retrieveMultiplePermissionProfilesApplication({
    pagination: {
      limit: query.pageSize,
      page: query.pageNumber,
    },
    search: query.search,
    workspaceId: workspace.id,
  });

  const response = c.json(result, 200);

  return response;
});

export { handler as retrieveMultiplePermissionProfilesPlatformHandler };
