import { app } from '@self/app';
import { createWorkspacesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { PlatformEncryption } from '@self/encryptions';
import { BadRequestException, ForbiddenException } from '@self/exceptions';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Creates a workspace for the authenticated platform user.',
  method: 'post',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/workspaces'),
  request: {
    body: {
      content: {
        'application/json': {
          schema: validation().tables().workspaces().insertable(),
        },
      },
    },
  },
  responses: {
    201: {
      content: {
        'application/json': {
          schema: validation().tables().workspaces().selectable(),
        },
      },
      description: 'The workspace was created.',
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
  const body = c.req.valid('json');
  let picture: string | null | undefined = body.picture;

  if(body.picture) {
    let decrypted: ReturnType<typeof PlatformEncryption.decryptUploadPath>;

    try {
      decrypted = PlatformEncryption.decryptUploadPath(body.picture);
    } catch {
      throw new BadRequestException({
        feedback: {
          enUs: 'The workspace picture upload path is invalid.',
          esEs: 'La ruta de carga de la imagen del workspace no es válida.',
          ptBr: 'O caminho do upload da imagem do espaço de trabalho é inválido.',
        },
        message: 'Invalid encrypted workspace picture upload path.',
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
          enUs: 'The workspace picture upload must be a PNG file.',
          esEs: 'La carga de la imagen del workspace debe ser un archivo PNG.',
          ptBr: 'O upload da imagem do espaço de trabalho deve ser um arquivo PNG.',
        },
        message: 'Workspace picture upload must be a PNG file.',
      });
    }

    picture = decrypted.content.path;
  }

  const result = await createWorkspacesApplication({
    name: body.name,
    picture,
    userId: user.id,
  });

  const response = c.json(result, 201);

  return response;
});

export { handler as createWorkspacesPlatformHandler };
