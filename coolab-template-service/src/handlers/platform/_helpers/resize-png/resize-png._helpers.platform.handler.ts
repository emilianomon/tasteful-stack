import { app } from '@self/app';
import { resizePngHelpersApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Resizes a PNG image using cover fitting.',
  method: 'post',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/_helpers/resize-png'),
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: validation().object({
            file: validation().png(),
            height: validation()
              .coerce.number()
              .int()
              .min(1)
              .max(4_096),
            width: validation()
              .coerce.number()
              .int()
              .min(1)
              .max(4_096),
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
      description: 'A resized PNG image.',
    },
    400: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The image or requested dimensions are invalid.',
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
  const result = await resizePngHelpersApplication({
    file: body.file,
    height: body.height,
    width: body.width,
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

export { handler as resizePngHelpersPlatformHandler };
