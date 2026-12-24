import { copyStrict } from 'fast-copy';

export class DataUtil {

  public static ensure<T>({ value, error }: { value: T; error?: Error; }): NonNullable<T> {
    if(value === undefined || value === null) {
      throw error ?? new Error('The value is undefined or null.');
    }

    return value;
  }

  public static clone<T extends object>(value: T) {
    const cloned = copyStrict(value);
    return cloned;
  }

}
