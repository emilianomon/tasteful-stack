import { BadImplementationException } from '@self/exceptions/bad-implementation';
import { BadRequestException } from '@self/exceptions/bad-request';
import { ImageUtil } from '@self/utils';
import type { image } from '@self/validation/image';
import type { z } from 'zod';

type Params = {
  file: z.infer<ReturnType<typeof image>>;
};

export const ensurePngHelpersApplication = async (params: Params) => {
  const buffer = Buffer.from(await params.file.file.arrayBuffer());

  let result: Buffer;

  try {
    result = await ImageUtil.toPng({
      buffer,
      extension: params.file.extension,
    });
  } catch (error) {
    if(
      error instanceof BadRequestException
      || error instanceof BadImplementationException
    ) {
      throw error;
    }

    throw new BadRequestException({
      feedback: {
        enUs: 'The file must be a valid PNG, JPEG, or HEIC image.',
        esEs: 'El archivo debe ser una imagen PNG, JPEG o HEIC válida.',
        ptBr: 'O arquivo deve ser uma imagem PNG, JPEG ou HEIC válida.',
      },
      message: 'Invalid PNG, JPEG, or HEIC image.',
    });
  }

  return result;
};
