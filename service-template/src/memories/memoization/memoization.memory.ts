import { Memory, MemoryKey } from '@self/abstractions';
import { BadImplementationException } from '@self/exceptions';

class MemoizationMemory extends Memory {
  public async memo<TReturn>(params: {
    callback: () => Promise<TReturn>;
    decode: (value: unknown) => TReturn;
    key: MemoryKey;
    ttlSeconds?: number;
  }) {
    const cachedResult = await this.get(params.key);

    if(cachedResult !== null) {
      let parsed: unknown;

      try {
        parsed = JSON.parse(cachedResult);
      } catch {
        throw new BadImplementationException({
          ctaType: 'support-contact',
          feedback: {
            enUs: 'The cached data is invalid.',
            esEs: 'Los datos en caché no son válidos.',
            ptBr: 'Os dados em cache são inválidos.',
          },
          message: 'Invalid cached JSON data.',
        });
      }

      const mapped = params.decode(parsed);

      return mapped;
    }

    const result = await params.callback();

    if(result === undefined) {
      return result;
    }

    const serialized = JSON.stringify(result);
    const resultSizeInBytes = Buffer.byteLength(serialized, 'utf8');

    if(resultSizeInBytes > 1024 * 1024 * 32) {
      throw new BadImplementationException({
        ctaType: 'support-contact',
        feedback: {
          enUs: 'Memoized function result is too large.',
          esEs: 'El resultado de la función memorizada es demasiado grande.',
          ptBr: 'Resultado da função memorizada é muito grande.',
        },
        message: 'Memoized function result is too large.',
      });
    }

    await this.set(params.key, serialized, params.ttlSeconds);

    return result;
  }

  public purge(key: MemoryKey) {
    const result = this.delete(key);

    return result;
  }

  public async purgeAll() {
    const keys = await this.getKeys('memo:*');

    await Promise.all(keys.map(key => {
      const result = this.delete(key);

      return result;
    }));

    return keys.length;
  }
}

const memory = new MemoizationMemory();

export { memory as MemoizationMemory };
