import { Encryption } from '@self/abstractions';
import { env } from '@self/consts/env';
import { FileExtensionsUtil } from '@self/utils';
import type { file } from '@self/validation/file';
import { z } from 'zod';

type FileExtension = z.infer<ReturnType<typeof file>>['extension'];

type AccessTokenContent = {
  email: string;
  id: string;
};

type AuthenticationTokenContent = {
  email: string;
  id: string;
};

type UploadPath = `${string}.${FileExtension}`;

type UploadPathContent = {
  name: string;
  path: UploadPath;
  userId: string;
};

type DecryptedUploadPathContent = {
  extension: FileExtension;
  name: string;
  path: string;
  userId: string;
};

class PlatformEncryption extends Encryption {
  private accessTokenSchema = this.validator().object({
    email: this.validator().email(),
    id: this.validator().id(),
  }) satisfies z.ZodType<AccessTokenContent>;

  private authenticationTokenSchema = this.validator().object({
    email: this.validator().email(),
    id: this.validator().id(),
  }) satisfies z.ZodType<AuthenticationTokenContent>;

  private uploadPathSchema = this.validator()
    .object({
      name: this.validator().string(),
      path: this.validator().string(),
      userId: this.validator().id(),
    })
    .transform((value): DecryptedUploadPathContent => {
      const extension: FileExtension = FileExtensionsUtil.get(value.path);
      const result: DecryptedUploadPathContent = {
        extension,
        name: value.name,
        path: value.path,
        userId: value.userId,
      };

      return result;
    }) satisfies z.ZodType<DecryptedUploadPathContent>;

  constructor() {
    super(env.AUTH_ENCRYPTION_PRIVATE_KEY);
  }

  public encryptAccessToken(content: AccessTokenContent) {
    const encrypted = this.encrypt(content);

    return encrypted;
  }

  public encryptAuthenticationToken(content: AuthenticationTokenContent) {
    const encrypted = this.encrypt(content);

    return encrypted;
  }

  public encryptUploadPath(content: UploadPathContent) {
    const encrypted = this.encrypt(content);

    return encrypted;
  }

  public decryptAccessToken(content: string) {
    const decrypted = this.decrypt(content);
    const parsed = this.createSchema(this.accessTokenSchema).parse(decrypted);

    return parsed;
  }

  public decryptAuthenticationToken(content: string) {
    const decrypted = this.decrypt(content);
    const parsed = this.createSchema(this.authenticationTokenSchema).parse(decrypted);

    return parsed;
  }

  public decryptUploadPath(content: string) {
    const decrypted = this.decrypt(content);
    const parsed = this.createSchema(this.uploadPathSchema).parse(decrypted);

    return parsed;
  }
}

const encryption = new PlatformEncryption();

export { encryption as PlatformEncryption };
