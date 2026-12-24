import { BadImplementationException } from '@self/exceptions';
import type { file } from '@self/validation/file';
import type { z } from 'zod';

type FileExtension = z.infer<ReturnType<typeof file>>['extension'];

class FileExtensionsUtil {
  public get(path: string): FileExtension {
    const extensions: Array<FileExtension> = [
      'docx',
      'md',
      'pdf',
      'png',
      'pptx',
      'txt',
      'wav',
      'xlsx',
    ];
    const normalizedPath = path.toLowerCase();
    const extension: FileExtension | undefined = extensions.find(item => {
      const matches = normalizedPath.endsWith(`.${item}`);

      return matches;
    });

    if(!extension) {
      throw new BadImplementationException({
        feedback: {
          enUs: 'An unexpected file extension was found.',
          esEs: 'Se encontró una extensión de archivo inesperada.',
          ptBr: 'Uma extensão de arquivo inesperada foi encontrada.',
        },
        message: `Unsupported internal file path: ${path}`,
      });
    }

    const result: FileExtension = extension;

    return result;
  }

  public getContentType(path: string): string {
    const extension: FileExtension = this.get(path);
    const contentTypes: Record<FileExtension, string> = {
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      md: 'text/markdown',
      pdf: 'application/pdf',
      png: 'image/png',
      pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      txt: 'text/plain',
      wav: 'audio/wav',
      xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    };
    const result: string = contentTypes[extension];

    return result;
  }
}

const util = new FileExtensionsUtil();

export { util as FileExtensionsUtil };
