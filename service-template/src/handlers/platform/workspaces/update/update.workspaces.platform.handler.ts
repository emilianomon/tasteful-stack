import { app } from '@self/app';
import { updateWorkspacesApplication } from '@self/application';
import { PlatformContext } from '@self/contexts';
import { PlatformEncryption } from '@self/encryptions';
import { BadRequestException } from '@self/exceptions/bad-request';
import { ForbiddenException } from '@self/exceptions/forbidden';
import { RoutingUtil } from '@self/utils';
import { validation } from '@self/validation';

const handler = app.openapi(RoutingUtil.route({
  description: 'Updates the active workspace.',
  method: 'patch',
  middleware: PlatformContext.middleware(),
  path: RoutingUtil.path('/platform/v1/workspaces/{id}'),
  request: {
    body: {
      content: {
        'application/json': {
          schema: validation().helpers().ensureField(
            validation().tables().workspaces().updatable(),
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
          schema: validation().tables().workspaces().selectable(),
        },
      },
      description: 'The workspace was updated.',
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
      description: 'The user is not authorized to update the workspace.',
    },
    404: {
      content: {
        'application/json': {
          schema: validation().exception(),
        },
      },
      description: 'The workspace was not found.',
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
  const body = c.req.valid('json');
  let picture: string | null | undefined = body.picture;

  if(params.id !== workspace.id) {
    throw new BadRequestException({
      feedback: {
        enUs: 'The workspace ID must match the active workspace.',
        esEs: 'El ID del workspace debe coincidir con el workspace activo.',
        ptBr: 'O ID do workspace deve corresponder ao workspace ativo.',
      },
      message: 'The workspace ID must match the active workspace.',
    });
  }

  PlatformContext.checkPermissions({ permissions: ['workspace:manage'] });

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

  const result = await updateWorkspacesApplication({
    id: workspace.id,
    name: body.name,
    picture,
  });

  const response = c.json(result, 200);

  return response;
});

export { handler as updateWorkspacesPlatformHandler };
