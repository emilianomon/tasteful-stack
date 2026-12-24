import { env } from '@self/consts';
import winston from 'winston';

type Metadata = Record<string, unknown>;

class LoggingUtil {
  private readonly logger = winston.createLogger({
    defaultMeta: {
      env: env.NODE_ENV,
      service: env.SERVICE_NAME,
    },
    handleExceptions: true,
    level: 'silly',
    transports: [
      new winston.transports.Console({
        format: winston.format.json(),
      }),
    ],
  });

  public debug(message: string, metadata?: Metadata) {
    this.logger.debug(message, metadata);
  }

  public error(message: string, metadata?: Metadata) {
    this.logger.error(message, metadata);
  }

  public info(message: string, metadata?: Metadata) {
    this.logger.info(message, metadata);
  }

  public warn(message: string, metadata?: Metadata) {
    this.logger.warn(message, metadata);
  }
}

const util = new LoggingUtil();

export { util as LoggingUtil };
