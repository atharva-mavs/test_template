import { Inject, Injectable } from '@nestjs/common';

import { AppLoggerService } from './logger/logger.service.js';

@Injectable()
export class AppService {
  @Inject(AppLoggerService)
  private readonly logger: AppLoggerService;

  constructor(logger: AppLoggerService) {
    this.logger = logger;
  }

  getHello(): string {
    this.logger.log(
      'This is a sample log statement to introduce you to logger service. Visit https://github.com/MavsAI-AI/nodejs-logger to learn more about logger service.',
    );
    return 'Hi from MavsAI';
  }
}
