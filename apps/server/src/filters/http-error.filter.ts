import { HttpError } from '@mavsai-ai/http-errors';
import { Catch, Injectable } from '@nestjs/common';

import type { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
import type { Response } from 'express';

@Catch(HttpError)
@Injectable()
export class HttpErrorFilter implements ExceptionFilter {
  async catch(exception: HttpError, host: ArgumentsHost): Promise<void> {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const serialized = exception.toSerialized();

    const status = serialized.status ?? 500;
    response.status(status).json({
      error: {
        id: serialized.id,
        code: serialized.code,
        message: serialized.safeMessage,
        status,
        timestamp: serialized.ts,
        techMessage: serialized.techMessage,
        details: exception.details ? exception.details : undefined,
        retryable: serialized.retryable,
      },
    });
  }
}
