import { app } from '@self/app';
import { updateUsersApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { PlatformEncryption } from '@self/encryptions';
import { BadRequestException, ForbiddenException } from '@self/exceptions';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Updates the authenticated platform user.',
  method: 'patch',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/users/{id}'),
  request: {
    body: {
      content: {
        'application/json': {
          schema: validation().helpers().ensureField(
            validation().tables().users().updatable(),
          ),
        },
      },
    },
    params: validation().object({
      id: validation().literal('me'),
    }),
  },
  responses: {
    200: {
      content: {
        'application/json': {
          schema: validation().tables().users().selectable().pick({
            createdAt: true,
            email: true,
            emailStatus: true,
            id: true,
            lastAuthenticationAt: true,
            name: true,
            picture: true,
            updatedAt: true,
          }),
        },
      },
      description: 'The updated authenticated user.',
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
      description: 'The uploaded picture belongs to another user.',
    },
    404: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The authenticated user was not found.',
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
  tags: ['Users'],
}), async c => {
  const user = PlatformContext.getUser();
  const body = c.req.valid('json');
  let picture: string | null | undefined = body.picture;

  if(body.picture) {
    let decrypted: ReturnType<typeof PlatformEncryption.decryptUploadPath>;

    try {
      decrypted = PlatformEncryption.decryptUploadPath(body.picture);
    } catch {
      throw new BadRequestException({
        feedback: {
          enUs: 'The user picture upload path is invalid.',
          esEs: 'La ruta de carga de la imagen de usuario no es válida.',
          ptBr: 'O caminho do upload da imagem do usuário é inválido.',
        },
        message: 'Invalid encrypted user picture upload path.',
      });
    }

    if(decrypted.content.userId !== user.id) {
      throw new ForbiddenException({
        feedback: {
          enUs: 'The upload belongs to another user.',
          esEs: 'La carga pertenece a otro usuario.',
          ptBr: 'O upload pertence a outro usuário.',
        },
        message: 'Forbidden upload path.',
      });
    }

    if(decrypted.content.extension !== 'png') {
      throw new BadRequestException({
        feedback: {
          enUs: 'The user picture upload must be a PNG file.',
          esEs: 'La carga de la imagen de usuario debe ser un archivo PNG.',
          ptBr: 'O upload da imagem do usuário deve ser um arquivo PNG.',
        },
        message: 'User picture upload must be a PNG file.',
      });
    }

    picture = decrypted.content.path;
  }

  const result = await updateUsersApplication({
    id: user.id,
    name: body.name,
    picture,
  });

  const response = c.json(result, 200);

  return response;
});

export { handler as updateUsersPlatformHandler };
