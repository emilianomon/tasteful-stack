import { BadRequestException } from '@self/exceptions/bad-request';
import type { image } from '@self/validation/image';
import convertHeic from 'heic-convert';
import { imageSize } from 'image-size';
import sharp from 'sharp';
import type { z } from 'zod';

type SharpInstance = ReturnType<typeof sharp>;
type SharpMetadata = Awaited<ReturnType<SharpInstance['metadata']>>;
type ImageExtension = z.infer<ReturnType<typeof image>>['extension'];

type ResizeParams = {
  buffer: Buffer;
  height: number;
  width: number;
};

class ImageUtil {
  private readonly maxInputPixels = 25_000_000;

  public async compressPng(buffer: Buffer): Promise<Buffer> {
    const instance: SharpInstance = this.create(buffer);
    const metadata: SharpMetadata = await instance.metadata();

    if(metadata.format !== 'png') {
      throw new BadRequestException({
        feedback: {
          enUs: 'The file must contain a PNG image.',
          esEs: 'El archivo debe contener una imagen PNG.',
          ptBr: 'O arquivo deve conter uma imagem PNG.',
        },
        message: `Unexpected PNG input format: ${metadata.format || 'unknown'}.`,
      });
    }

    const compressed: Buffer = await instance
      .autoOrient()
      .png({
        compressionLevel: 9,
        effort: 10,
      })
      .toBuffer();

    const result: Buffer = compressed;

    return result;
  }

  public async resizePng(params: ResizeParams): Promise<Buffer> {
    const instance: SharpInstance = this.create(params.buffer);
    const metadata: SharpMetadata = await instance.metadata();

    if(metadata.format !== 'png') {
      throw new BadRequestException({
        feedback: {
          enUs: 'The file must contain a PNG image.',
          esEs: 'El archivo debe contener una imagen PNG.',
          ptBr: 'O arquivo deve conter uma imagem PNG.',
        },
        message: `Unexpected PNG input format: ${metadata.format || 'unknown'}.`,
      });
    }

    const result: Buffer = await instance
      .autoOrient()
      .resize({
        fit: 'cover',
        height: params.height,
        position: 'centre',
        width: params.width,
      })
      .png({
        compressionLevel: 9,
        effort: 10,
      })
      .toBuffer();

    return result;
  }

  public async toPng(params: {
    buffer: Buffer;
    extension: ImageExtension;
  }): Promise<Buffer> {
    if(params.extension === 'heic') {
      const dimensions = imageSize(params.buffer);

      if(
        !Number.isSafeInteger(dimensions.height)
        || !Number.isSafeInteger(dimensions.width)
        || dimensions.height <= 0
        || dimensions.width <= 0
      ) {
        throw new BadRequestException({
          feedback: {
            enUs: 'The HEIC image dimensions are unavailable.',
            esEs: 'Las dimensiones de la imagen HEIC no están disponibles.',
            ptBr: 'As dimensões da imagem HEIC não estão disponíveis.',
          },
          message: 'HEIC image dimensions are unavailable.',
        });
      }

      if(dimensions.width > this.maxInputPixels / dimensions.height) {
        throw new BadRequestException({
          feedback: {
            enUs: 'The HEIC image dimensions are too large.',
            esEs: 'Las dimensiones de la imagen HEIC son demasiado grandes.',
            ptBr: 'As dimensões da imagem HEIC são muito grandes.',
          },
          message: 'HEIC image exceeds the maximum pixel count.',
        });
      }

      const converted: Uint8Array = await convertHeic({
        buffer: params.buffer,
        format: 'PNG',
      });

      const result: Buffer = Buffer.from(converted);

      return result;
    }

    const instance: SharpInstance = this.create(params.buffer);
    const metadata: SharpMetadata = await instance.metadata();

    const expectedFormat: 'jpeg' | 'png' = params.extension === 'png'
      ? 'png'
      : 'jpeg';

    if(metadata.format !== expectedFormat) {
      throw new BadRequestException({
        feedback: {
          enUs: 'The image content must match its file extension.',
          esEs: 'El contenido de la imagen debe coincidir con la extensión del archivo.',
          ptBr: 'O conteúdo da imagem deve corresponder à extensão do arquivo.',
        },
        message: `Image format mismatch: expected ${expectedFormat}, received ${metadata.format || 'unknown'}.`,
      });
    }

    if(params.extension === 'png') {
      const result: Buffer = params.buffer;

      return result;
    }

    const result: Buffer = await instance
      .autoOrient()
      .png()
      .toBuffer();

    return result;
  }

  private create(buffer: Buffer): SharpInstance {
    const instance: SharpInstance = sharp(buffer, {
      limitInputPixels: this.maxInputPixels,
    });

    return instance;
  }
}

const util = new ImageUtil();

export { util as ImageUtil };
