import { app } from '@self/app';
import { ensurePngHelpersApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Returns a PNG from a PNG, JPEG, or HEIC upload.',
  method: 'post',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/_helpers/ensure-png'),
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: validation()
            .object({
              file: validation().image(),
            }),
        },
      },
    },
  },
  responses: {
    200: {
      content: {
        'image/png': {
          schema: validation()
            .string()
            .openapi({
              format: 'binary',
              type: 'string',
            }),
        },
      },
      description: 'A PNG image.',
    },
    400: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The image is invalid or unsupported.',
    },
    401: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The request is not authenticated.',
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
  tags: ['Helpers'],
}), async c => {
  const body = c.req.valid('form');
  const result = await ensurePngHelpersApplication({
    file: body.file,
  });

  const response = c.body(
    new Uint8Array(result),
    200,
    {
      'Content-Type': 'image/png',
    },
  );

  return response;
});

export { handler as ensurePngHelpersPlatformHandler };
