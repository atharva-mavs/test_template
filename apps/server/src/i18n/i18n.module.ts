import { Module } from '@nestjs/common';
import i18next from 'i18next';

import enMessages from './en.json' with { type: 'json' }; // The standard way to import JSON in TS/CJS
import frMessages from './fr.json' with { type: 'json' };
import hiMessages from './hi.json' with { type: 'json' };
import { I18nService } from './i18n.service.js';
import techMessages from './techMessages.json' with { type: 'json' };

@Module({
  providers: [I18nService],
  exports: [I18nService],
})
export class I18nModule {
  constructor() {
    i18next
      .init({
        lng: 'en',
        fallbackLng: 'en',
        preload: ['en', 'fr', 'hi'],
        ns: ['safe', 'tech'],
        defaultNS: 'safe',
        interpolation: {
          escapeValue: false,
          prefix: '{',
          suffix: '}',
        },
      })
      .catch((error) => {
        throw error;
      });

    i18next.addResourceBundle('en', 'safe', enMessages, true, true);
    i18next.addResourceBundle('fr', 'safe', frMessages, true, true);
    i18next.addResourceBundle('hi', 'safe', hiMessages, true, true);

    i18next.addResourceBundle('en', 'tech', techMessages, true, true);
  }
}
