import { Injectable, Scope } from '@nestjs/common';
import i18next from 'i18next';

import type { TFunction } from 'i18next';

@Injectable({ scope: Scope.REQUEST })
export class I18nService {
  private tSafe: TFunction | undefined;
  private tTech: TFunction | undefined;

  setLanguage(lang: string) {
    this.tSafe = i18next.getFixedT(lang, 'safe');
    this.tTech = i18next.getFixedT('en', 'tech');
  }

  translateSafe(messageCode: string, args?: Record<string, unknown>): string {
    if (!this.tSafe) {
      throw new Error('tSafe is not initialized. Call setLanguage first.');
    }
    return this.tSafe(messageCode, args ?? {});
  }

  translateTech(messageCode: string, args?: Record<string, unknown>): string | undefined {
    if (!this.tTech) {
      throw new Error('tTech is not initialized. Call setLanguage first.');
    }
    const techMsg = this.tTech(messageCode, args ?? {});
    return techMsg !== messageCode ? techMsg : undefined; // Return undefined if not found
  }
}
