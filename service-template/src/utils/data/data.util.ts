import { serializeError } from 'serialize-error';

class DataUtil {
  public stringifyError(error: unknown) {
    const serialized = serializeError(error);
    const parsed = JSON.stringify(serialized);

    return parsed;
  }
}

const util = new DataUtil();

export { util as DataUtil };
