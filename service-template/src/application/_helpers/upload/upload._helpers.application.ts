import { PlatformEncryption } from '@self/encryptions';
import { FlyTigrisSource, FlyTigrisSourcePath } from '@self/sources/fly-tigris';
import { RandomizeUtil } from '@self/utils';
import type { file } from '@self/validation/file';
import type { z } from 'zod';

type Params = {
  file: z.infer<ReturnType<typeof file>>;
  userId: string;
};

export const uploadHelpersApplication = async (params: Params) => {
  const { name } = params.file.file;
  const buffer = Buffer.from(await params.file.file.arrayBuffer());
  const path: FlyTigrisSourcePath = `uploads/${RandomizeUtil.uuid()}.${params.file.extension}`;
  await FlyTigrisSource.upload(buffer, path);

  const encryptedPath = PlatformEncryption.encryptUploadPath({
    name,
    path,
    userId: params.userId,
  });

  const url = await FlyTigrisSource.getSignedUrl(path);

  const result = {
    path: encryptedPath,
    url,
  };

  return result;
};
