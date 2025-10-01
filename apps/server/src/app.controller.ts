import { wrapExternalError, createAppError, setErrorContext } from '@mavsai-ai/errors';
import { createHttpError, wrapHttpError, ensureHttpError } from '@mavsai-ai/http-errors';
import { Controller, Get, HttpException, Param, Headers } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Please REMOVE the endpoint after testing.
  @Get('/')
  @ApiOperation({ summary: 'Get welcome message' })
  @ApiResponse({ status: 200, description: 'Returns a simple greeting message' })
  getHello(): string {
    return this.appService.getHello();
  }

  // This is a demonstration endpoint for using the Error Library. 
  // This endpoint is used to trigger different types of errors for testing the error handling middleware
  // Please REMOVE the endpoint after testing
  @ApiOperation({ summary: 'Trigger different types of errors' })
  @ApiResponse({ status: 200, description: 'Showcases a suite of errors supported by the error library' })
  @Get('error/:type')
  async triggerError(
    @Param('type') type: string,
    @Headers('accept-language') lang: string | undefined,
  ): Promise<unknown> {
    const normalizedLang = lang?.split(',')[0]?.split('-')[0] ?? 'en';
    return new Promise((resolve, reject) => {
      setErrorContext({ requestId: 'req-123', lang: normalizedLang }, () => {
        try {
          switch (type) {
            case 'simple':
              throw createHttpError('error.ah.not_found', 'Not found', {
                messageCode: 'error.ah.not_found',
                args: { query: 'mock-query' },
                status: 404,
                exposeDetails: true,
                details: { resource: 'mock-resource' },
              });

            case 'auth':
              throw createHttpError('error.ah.auth.user_not_admin', 'Unauthorized', {
                messageCode: 'error.ah.auth.user_not_admin',
                args: {
                  user: 'John Doe',
                  code: 'error.ah.auth.user_not_admin',
                },
                status: 403,
              });

            case 'wrapped':
              const externalErr: unknown = new Error('Database connection failed (ECONNREFUSED)');
              throw wrapHttpError(externalErr, 'Database issue');

            case 'ensure':
              const unknownErr: unknown = { message: 'Unknown issue' };
              throw ensureHttpError(unknownErr, 'error.unknown');

            case 'serialized':
              const err = createAppError('error.test', 'Test error', {
                context: { requestId: 'req-123', lang: normalizedLang },
                messageCode: 'error.test',
                args: { test: 'value' },
              });
              resolve(err.toSerialized());
              return;

            case 'programming':
              throw createHttpError('programming.internal', 'Code bug', {
                status: 500,
                retryable: false,
                details: { line: 42, error: 'Null pointer' },
                exposeDetails: true,
              });

            case 'validation':
              throw createHttpError('validation.input', 'Invalid input', {
                messageCode: 'validation.input',
                args: { field: 'email' },
                status: 400,
                exposeDetails: true,
                details: { value: 'invalid@email' },
              });

            case 'ratelimit':
              throw createHttpError('ratelimit.exceeded', 'Rate limit exceeded', {
                messageCode: 'ratelimit.exceeded',
                args: { limit: 100 },
                status: 429,
                retryable: true,
              });

            case 'external':
              const thirdPartyErr = new Error('Third-party API timeout');
              throw wrapHttpError(thirdPartyErr, 'External service failure');

            case 'chained':
              const cause = new Error('Root cause');
              const wrapped = wrapExternalError(cause, 'Intermediate error');
              throw createHttpError('error.chained', 'Chained error', {
                cause: wrapped,
                messageCode: 'error.chained',
                args: { level: 3 },
              });

            default:
              throw new HttpException('Invalid error type', 400);
          }
        } catch (error) {
          reject(error);
        }
      });
    });
  }
}
