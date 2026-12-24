import { fileLimits } from '@self/consts/file-limits';
import { z } from 'zod';

type ImageExtension =
  | 'heic'
  | 'jpeg'
  | 'jpg'
  | 'png';

type ParsedImage = {
  extension: ImageExtension;
  file: File;
};

const imageExtensions: Array<ImageExtension> = [
  'heic',
  'jpeg',
  'jpg',
  'png',
];

const mimeTypesByExtension: Record<ImageExtension, Array<string>> = {
  heic: [
    'image/heic',
    'image/heif',
  ],
  jpeg: [
    'image/jpeg',
  ],
  jpg: [
    'image/jpeg',
  ],
  png: [
    'image/png',
  ],
};

export const image = () => {
  const schema = z.file()
    .max(fileLimits.maxFileSize)
    .openapi({
      format: 'binary',
      type: 'string',
    })
    .transform((value, context): ParsedImage => {
      const name = value.name.trim();

      if(name.length > 255) {
        context.addIssue({
          code: 'custom',
          message: 'The file name must be 255 characters or fewer.',
        });

        return z.NEVER;
      }

      const normalizedName = name.toLowerCase();
      const extension: ImageExtension | undefined = imageExtensions.find(item => {
        const matches = normalizedName.endsWith(`.${item}`);

        return matches;
      });

      if(
        !extension
        || !mimeTypesByExtension[extension].includes(value.type)
      ) {
        context.addIssue({
          code: 'custom',
          message: 'The file type must match a supported image extension.',
        });

        return z.NEVER;
      }

      if(
        extension === 'png'
        && value.size > fileLimits.maxPngFileSize
      ) {
        context.addIssue({
          code: 'custom',
          message: 'PNG files must be 5 MiB or smaller.',
        });

        return z.NEVER;
      }

      const result: ParsedImage = {
        extension,
        file: value,
      };

      return result;
    });

  return schema;
};
