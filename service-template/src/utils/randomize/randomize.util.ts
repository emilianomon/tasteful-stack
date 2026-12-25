import crypto from 'node:crypto';

class RandomizeUtil {
  public uuid() {
    const uuid = crypto.randomUUID();

    return uuid;
  }
}

const util = new RandomizeUtil();

export { util as RandomizeUtil };
