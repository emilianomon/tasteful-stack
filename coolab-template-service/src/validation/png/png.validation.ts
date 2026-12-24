import { fileLimits } from '@self/consts/file-limits';
import { z } from 'zod';

type PngExtension = 'png';

type ParsedPng = {
  extension: PngExtension;
  file: File;
};

const mimeTypes: Array<string> = [
  'image/png',
];

export const png = () => {
  const schema = z.file()
    .max(fileLimits.maxFileSize)
    .openapi({
      format: 'binary',
      type: 'string',
    })
    .transform((value, context): ParsedPng => {
      const name = value.name.trim();

      if(name.length > 255) {
        context.addIssue({
          code: 'custom',
          message: 'The file name must be 255 characters or fewer.',
        });

        return z.NEVER;
      }

      const normalizedName = name.toLowerCase();

      if(
        !normalizedName.endsWith('.png')
        || !mimeTypes.includes(value.type)
      ) {
        context.addIssue({
          code: 'custom',
          message: 'The file type must match a PNG extension.',
        });

        return z.NEVER;
      }

      if(value.size > fileLimits.maxPngFileSize) {
        context.addIssue({
          code: 'custom',
          message: 'PNG files must be 5 MiB or smaller.',
        });

        return z.NEVER;
      }

      const result: ParsedPng = {
        extension: 'png',
        file: value,
      };

      return result;
    });

  return schema;
};
