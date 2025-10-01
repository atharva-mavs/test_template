import { getErrorLocale } from '@mavsai-ai/errors';
import { configureHttpErrorHandling } from '@mavsai-ai/http-errors';
import { Module } from '@nestjs/common';
import i18next from 'i18next';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { I18nModule } from './i18n/i18n.module.js';
import { AppLoggerService } from './logger/logger.service.js';
import { LanguageMiddleware } from './middlewares/language.middleware.js';

import type { OnModuleInit, MiddlewareConsumer } from '@nestjs/common';

@Module({
  imports: [I18nModule],
  controllers: [AppController],
  providers: [AppService, AppLoggerService],
})
// export class AppModule {}

// For all routes we are providing this middleware to set the language of the user and accordingly i18n will be used to translate the error messages
export class AppModule implements OnModuleInit {
  onModuleInit(): void {
    configureHttpErrorHandling({
      translateErrorMessage: async (
        messageCode: string | undefined,
        args?: Record<string, unknown>,
      ): Promise<{ safeMessage: string; techMessage?: string }> => {
        if (!messageCode) {
          return { safeMessage: 'Unknown error' };
        }

        const lang = getErrorLocale() ?? 'en';

        try {
          const tSafe = i18next.getFixedT(lang, 'safe');
          const safeMessage = tSafe(messageCode, args ?? {});

          const tTech = i18next.getFixedT('en', 'tech');
          const techMessage = tTech(messageCode, args ?? {});
          const finalTech = techMessage !== messageCode ? techMessage : undefined;

          return { safeMessage, techMessage: finalTech ?? '' };
        } catch {
          return { safeMessage: 'Translation failed' };
        }
      },
    });
  }

  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(LanguageMiddleware).forRoutes('*');
  }
}
