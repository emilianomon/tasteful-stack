import { FlyTigrisSource, FlyTigrisSourcePath } from '@self/sources';
import { RandomizeUtil } from '@self/utils';

class UsersService {
  public async copyPicture(sourcePath: string) {
    const id = RandomizeUtil.uuid();
    const path: FlyTigrisSourcePath = `user-pictures/${id}.png`;
    const result = await FlyTigrisSource.copy({
      destinationPath: path,
      sourcePath,
    });

    return result;
  }

  public deletePicture(path: string) {
    const result = FlyTigrisSource.delete(path);

    return result;
  }

  public async ensurePictureUrl<T extends { picture: string | null }>(value: T) {
    const mapped = {
      ...value,
      picture: value.picture
        ? await FlyTigrisSource.getSignedUrl(value.picture)
        : null,
    };

    return mapped;
  }
}

const service = new UsersService();

export { service as UsersService };
