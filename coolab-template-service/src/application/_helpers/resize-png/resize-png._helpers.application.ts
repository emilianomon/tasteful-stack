import { BadRequestException } from '@self/exceptions';
import { ImageUtil } from '@self/utils';
import type { png } from '@self/validation/png';
import type { z } from 'zod';

type Params = {
  file: z.infer<ReturnType<typeof png>>;
  height: number;
  width: number;
};

export const resizePngHelpersApplication = async (params: Params) => {
  const buffer = Buffer.from(await params.file.file.arrayBuffer());

  let result: Buffer;

  try {
    result = await ImageUtil.resizePng({
      buffer,
      height: params.height,
      width: params.width,
    });
  } catch (error) {
    if(error instanceof BadRequestException) {
      throw error;
    }

    throw new BadRequestException({
      feedback: {
        enUs: 'The file must be a valid PNG image.',
        esEs: 'El archivo debe ser una imagen PNG válida.',
        ptBr: 'O arquivo deve ser uma imagem PNG válida.',
      },
      message: 'Invalid PNG image.',
    });
  }

  return result;
};
