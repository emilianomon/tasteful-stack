import { env } from '@self/consts';
import { BadImplementationException } from '@self/exceptions/bad-implementation';
import { UnknownException } from '@self/exceptions/unknown';
import { LoggingUtil } from '@self/utils';
import { createClient, RedisClientType } from 'redis';

const keyPrefix = 'coolab-template-service';
export type KeyPrefix = typeof keyPrefix;

type UserId = string;
type ChatId = string;

export type MemoryKey =
  | 'memo:*' // To allow purge all.
  | 'memo:active-socket-connections:platform'
  | `memo:user-in-platform-context:${UserId}`
  | `token-bucket:chat-message-send:${ChatId}:leases`
  | `token-bucket:chat-message-send:${ChatId}:queue`
  | `token-bucket:chat-message-send:${ChatId}:sequence`;

export type RedisKey = `${KeyPrefix}:${MemoryKey}`;

export abstract class Memory {
  public client: RedisClientType;
  private firstErrorAt: number | null = null;

  constructor() {
    this.client = createClient({
      commandOptions: {
        timeout: 2_000,
      },
      database: env.REDIS_DATABASE,
      maintNotifications: 'disabled',
      password: env.REDIS_PASSWORD || undefined,
      socket: {
        host: env.REDIS_URL,
        port: env.REDIS_PORT,
        reconnectStrategy: () => {
          const result = this.reconnectStrategy();

          return result;
        },
      },
    });

    this.client.on('error', error => {
      const result = this.onClientError(error);

      return result;
    });

    this.client.on('ready', () => {
      const result = this.onClientReady();

      return result;
    });
  }

  protected async set(key: MemoryKey, value: string, ttlSeconds = 300) {
    if(!this.client.isOpen) {
      await this.client.connect();
    }

    const redisKey: RedisKey = `${keyPrefix}:${key}`;
    const result = await this.client.set(redisKey, value, {
      expiration: {
        type: 'EX',
        value: ttlSeconds,
      },
    });

    return result;
  }

  protected async get(key: MemoryKey) {
    if(!this.client.isOpen) {
      await this.client.connect();
    }

    const redisKey: RedisKey = `${keyPrefix}:${key}`;
    const result = await this.client.get(redisKey);

    return result;
  }

  protected async delete(key: MemoryKey) {
    if(!this.client.isOpen) {
      await this.client.connect();
    }

    const redisKey: RedisKey = `${keyPrefix}:${key}`;
    const result = await this.client.del(redisKey);

    return result;
  }

  protected async evaluate(params: {
    arguments: Array<string>;
    keys: Array<MemoryKey>;
    script: string;
  }): Promise<unknown> {
    if(!this.client.isOpen) {
      await this.client.connect();
    }

    const keys: Array<RedisKey> = params.keys.map(key => {
      const result: RedisKey = `${keyPrefix}:${key}`;

      return result;
    });

    const result: unknown = await this.client.eval(params.script, {
      arguments: params.arguments,
      keys,
    });

    return result;
  }

  protected async getKeys(key: MemoryKey): Promise<Array<MemoryKey>> {
    if(!this.client.isOpen) {
      await this.client.connect();
    }

    const redisKey: RedisKey = `${keyPrefix}:${key}`;
    const keys: Array<string> = [];

    for await (const batch of this.client.scanIterator({
      COUNT: 100,
      MATCH: redisKey,
    })) {
      keys.push(...batch);
    }

    const mapped: Array<MemoryKey> = keys.map(item => {
      const memoryKey: string = item.replace(`${keyPrefix}:`, '');

      if(!this.isMemoryKey(memoryKey)) {
        throw new BadImplementationException({
          feedback: {
            enUs: 'An unexpected Redis memory key was found.',
            esEs: 'Se encontró una clave de memoria Redis inesperada.',
            ptBr: 'Uma chave de memória Redis inesperada foi encontrada.',
          },
          message: `Invalid Redis memory key: ${memoryKey}`,
        });
      }

      return memoryKey;
    });

    return mapped;
  }

  private isMemoryKey(key: string): key is MemoryKey {
    const result = key === 'memo:*'
      || key === 'memo:active-socket-connections:platform'
      || key.startsWith('memo:user-in-platform-context:')
      || key.startsWith('token-bucket:chat-message-send:');

    return result;
  }

  private reconnectStrategy() {
    if(this.firstErrorAt && Date.now() - this.firstErrorAt >= 60_000) {
      const result = new Error('Redis reconnection timed out after 60 seconds');

      return result;
    }

    return 1_000;
  }

  private onClientError(error: unknown) {
    if(!this.firstErrorAt) {
      this.firstErrorAt = Date.now();
    }

    LoggingUtil.error(`Redis memory error: ${JSON.stringify(error)}`);

    if(Date.now() - this.firstErrorAt >= 60_000) {
      throw new UnknownException({
        feedback: {
          enUs: 'Redis connection error.',
          esEs: 'Error de conexión con Redis.',
          ptBr: 'Erro de conexão Redis.',
        },
        message: JSON.stringify(error),
      });
    }
  }

  private onClientReady() {
    if(this.firstErrorAt) {
      LoggingUtil.info('Redis connection reestablished.');
    }

    this.firstErrorAt = null;
  }
}
