import { fileLimits } from '@self/consts/file-limits';
import { z } from 'zod';

type FileExtension =
  | 'docx'
  | 'md'
  | 'pdf'
  | 'png'
  | 'pptx'
  | 'txt'
  | 'wav'
  | 'xlsx';

type ParsedFile = {
  extension: FileExtension;
  file: File;
};

const fileExtensions: Array<FileExtension> = [
  'docx',
  'md',
  'pdf',
  'png',
  'pptx',
  'txt',
  'wav',
  'xlsx',
];

const mimeTypesByExtension: Record<FileExtension, Array<string>> = {
  docx: [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
  md: [
    'text/markdown',
    'text/plain',
  ],
  pdf: [
    'application/pdf',
  ],
  png: [
    'image/png',
  ],
  pptx: [
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ],
  txt: [
    'text/plain',
  ],
  wav: [
    'audio/wav',
    'audio/x-wav',
  ],
  xlsx: [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ],
};

export const file = () => {
  const schema = z.file()
    .max(fileLimits.maxFileSize)
    .openapi({
      format: 'binary',
      type: 'string',
    })
    .transform((value, context): ParsedFile => {
      const name = value.name.trim();

      if(name.length > 255) {
        context.addIssue({
          code: 'custom',
          message: 'The file name must be 255 characters or fewer.',
        });

        return z.NEVER;
      }

      const normalizedName = name.toLowerCase();
      const extension: FileExtension | undefined = fileExtensions.find(item => {
        const matches = normalizedName.endsWith(`.${item}`);

        return matches;
      });

      if(
        !extension
        || !mimeTypesByExtension[extension].includes(value.type)
      ) {
        context.addIssue({
          code: 'custom',
          message: 'The file type must match a supported extension.',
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

      const result: ParsedFile = {
        extension,
        file: value,
      };

      return result;
    });

  return schema;
};
