import { Readable } from 'node:stream';

import {
  CopyObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { env } from '@self/consts';
import { BadRequestException } from '@self/exceptions';
import { FileExtensionsUtil } from '@self/utils';
import type { file } from '@self/validation/file';
import type { z } from 'zod';

type FileExtension = z.infer<ReturnType<typeof file>>['extension'];

type EphemeralFolder = 'uploads';
type Folder =
  | EphemeralFolder
  | 'chat-assets'
  | 'user-pictures'
  | 'workspace-pictures';
type UUID = string;
type UploadResult = Awaited<ReturnType<Upload['done']>>;

export type Path = `${Folder}/${UUID}.${FileExtension}`;

const signedUrlExpiresIn = 60 * 60 * 24 * 7;

class FlyTigrisSource {
  public client: S3Client;

  private readonly bucket = env.BUCKET_NAME;
  private readonly ephemeralBucket = env.EPHEMERAL_BUCKET_NAME;

  constructor() {
    this.client = new S3Client();
  }

  public async upload(buffer: Buffer, path: Path) {
    const fileStream: Readable = Readable.from(buffer);
    const bucket: string = this.getBucket(path);

    const handleUploadFailure = (error: unknown): never => {
      fileStream.destroy();
      throw error;
    };

    let contentType: string;

    try {
      contentType = FileExtensionsUtil.getContentType(path);
    } catch (error) {
      const failure: never = handleUploadFailure(error);

      return failure;
    }

    let upload: Upload;

    try {
      upload = new Upload({
        client: this.client,
        params: {
          Body: fileStream,
          Bucket: bucket,
          ContentType: contentType,
          Key: path,
        },
      });
    } catch (error) {
      const failure: never = handleUploadFailure(error);

      return failure;
    }

    try {
      const result: UploadResult = await upload.done();

      return result;
    } catch (error) {
      const failure: never = handleUploadFailure(error);

      return failure;
    }
  }

  public async delete(path: string) {
    const command = new DeleteObjectCommand({
      Bucket: this.getBucket(path),
      Key: path,
    });

    await this.client.send(command);
  }

  public async copy(params: {
    destinationPath: Path;
    sourcePath: string;
  }) {
    const sourceBucket = this.getBucket(params.sourcePath);
    const destinationBucket = this.getBucket(params.destinationPath);
    const copySource = `${sourceBucket}/${encodeURIComponent(params.sourcePath)}`;
    const command = new CopyObjectCommand({
      Bucket: destinationBucket,
      ContentType: FileExtensionsUtil.getContentType(params.destinationPath),
      CopySource: copySource,
      Key: params.destinationPath,
      MetadataDirective: 'REPLACE',
    });

    await this.client.send(command);

    const result = params.destinationPath;

    return result;
  }

  public async getSignedUrl(path: string) {
    if(path.startsWith('https://')) {
      throw new BadRequestException({
        feedback: {
          enUs: 'Path must not be a URL.',
          esEs: 'La ruta no debe ser una URL.',
          ptBr: 'O caminho não deve ser uma URL.',
        },
        message: 'Path must not be a URL.',
      });
    }

    const command = new GetObjectCommand({
      Bucket: this.getBucket(path),
      Key: path,
    });

    const url = await getSignedUrl(this.client, command, {
      expiresIn: signedUrlExpiresIn,
    });

    return url;
  }

  private getBucket(path: string) {
    const isEphemeral = path.startsWith('uploads/');
    const bucket = isEphemeral ? this.ephemeralBucket : this.bucket;

    return bucket;
  }
}

const source = new FlyTigrisSource();

export { source as FlyTigrisSource };
