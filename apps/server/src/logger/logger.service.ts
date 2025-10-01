// src/logger/logger.service.ts
import { createCorrelationIdCallback, LogMeta } from '@mavsai-ai/logger-core';
import { createPinoLogger } from '@mavsai-ai/logger-pino';
import { Injectable } from '@nestjs/common';

import type { Logger } from '@mavsai-ai/logger-core';
import type { LoggerService as NestLoggerService } from '@nestjs/common';

@Injectable()
export class AppLoggerService implements NestLoggerService {
  private readonly logger: Logger;

  constructor() {
    // Create LogMeta with correlation callback
    const logMeta: LogMeta = new LogMeta(
      'my-nestjs-app',
      '1.0.0',
      createCorrelationIdCallback(),
      // This will get correlation ID from async context
      {
        environment: process.env['NODE_ENV'] || 'development',
        service: 'api-gateway',
      },
    );

    // Create Pino logger with LogMeta
    this.logger = createPinoLogger({
      level: 'info',
      logMeta,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'HH:MM:ss Z',
          ignore: 'pid,hostname',
        },
      },
    });
  }

  log(message: string, context?: string): void {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string): void {
    this.logger.error(message, { trace, context });
  }

  warn(message: string, context?: string): void {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string): void {
    this.logger.debug(message, { context });
  }

  verbose(message: string, context?: string): void {
    this.logger.debug(message, { context, level: 'verbose' });
  }

  // Direct access to the underlying logger for custom logging
  getLogger(): Logger {
    return this.logger;
  }
}
