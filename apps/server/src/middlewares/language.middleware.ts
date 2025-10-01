import { Injectable } from '@nestjs/common';

import { I18nService } from '../i18n/i18n.service.js';

import type { NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class LanguageMiddleware implements NestMiddleware {
  constructor(private i18nService: I18nService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const lang = req.headers['accept-language']?.split(',')[0] || 'en';
    this.i18nService.setLanguage(lang);
    next();
  }
}
