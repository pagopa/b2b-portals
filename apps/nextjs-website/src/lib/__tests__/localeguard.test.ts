import { describe, expect, it } from 'vitest';
import { defineRedirectBehaviour } from '../localeGuard';

const supportedLangs = ['it', 'en', 'fr'];

describe('defineRedirectBehaviour - no preferredLang', () => {
  it('should suggest the browser language when it is supported and differs from the current language', () => {
    const supportedLocaleResult = defineRedirectBehaviour({
      preferredLang: null,
      browserLang: 'it',
      supportedLangs,
      locale: 'en',
    });
    const unsupportedLocaleResult = defineRedirectBehaviour({
      preferredLang: null,
      browserLang: 'it',
      supportedLangs,
      locale: 'sl',
    });
    const expectedResult = {
      redirect: 'browser',
      localStorage: 'write',
    };
    expect(supportedLocaleResult).toStrictEqual(expectedResult);
    expect(unsupportedLocaleResult).toStrictEqual(expectedResult);
  });

  it('should suggest the default language when neither the current nor the browser language is supported', () => {
    const sameLanguageResult = defineRedirectBehaviour({
      preferredLang: null,
      browserLang: 'sl',
      supportedLangs,
      locale: 'sl',
    });
    const differentLanguageResult = defineRedirectBehaviour({
      preferredLang: null,
      browserLang: 'sl',
      supportedLangs,
      locale: 'de',
    });
    const expectedResult = {
      redirect: 'default',
    };
    expect(sameLanguageResult).toStrictEqual(expectedResult);
    expect(differentLanguageResult).toStrictEqual(expectedResult);
  });

  it('should not suggest a language change when the browser language is unsupported and the current language is supported', () => {
    const result = defineRedirectBehaviour({
      preferredLang: null,
      browserLang: 'sl',
      supportedLangs,
      locale: 'en',
    });
    expect(result).toStrictEqual({});
  });

  it('should not suggest a language change when the browser and current languages coincide and are supported', () => {
    const result = defineRedirectBehaviour({
      preferredLang: null,
      browserLang: 'en',
      supportedLangs,
      locale: 'en',
    });
    expect(result).toStrictEqual({});
  });
});

describe('defineRedirectBehaviour - with preferredLang', () => {
  it('should suggest the preferred language when it differs from the current language', () => {
    const result = defineRedirectBehaviour({
      preferredLang: 'it',
      browserLang: 'en',
      supportedLangs,
      locale: 'en',
    });
    expect(result).toStrictEqual({ redirect: 'preferred' });
  });

  it('should indicate preference removal without suggesting a language change when the preferred and browser languages are unsupported but the current language is supported', () => {
    const result = defineRedirectBehaviour({
      preferredLang: 'sl',
      browserLang: 'sl',
      supportedLangs,
      locale: 'en',
    });
    expect(result).toStrictEqual({
      localStorage: 'delete',
    });
  });

  it('should indicate preference removal without suggesting a language change when the preferred language is unsupported but the browser and current languages coincide and are supported', () => {
    const result = defineRedirectBehaviour({
      preferredLang: 'sl',
      browserLang: 'en',
      supportedLangs,
      locale: 'en',
    });
    expect(result).toStrictEqual({
      localStorage: 'delete',
    });
  });

  it('should suggest the browser language when the preferred language is unsupported and the browser language is supported and differs from the current language', () => {
    const supportedLocaleResult = defineRedirectBehaviour({
      preferredLang: 'sl',
      browserLang: 'en',
      supportedLangs,
      locale: 'it',
    });
    const unsupportedLocaleResult = defineRedirectBehaviour({
      preferredLang: 'sl',
      browserLang: 'en',
      supportedLangs,
      locale: 'de',
    });
    const expectedResult = {
      redirect: 'browser',
      localStorage: 'write',
    };
    expect(supportedLocaleResult).toStrictEqual(expectedResult);
    expect(unsupportedLocaleResult).toStrictEqual(expectedResult);
  });

  it('should not suggest a language change when the preferred and current languages coincide and are supported', () => {
    const sameBrowserLanguageResult = defineRedirectBehaviour({
      preferredLang: 'it',
      browserLang: 'it',
      supportedLangs,
      locale: 'it',
    });
    const differentSupportedBrowserLanguageResult = defineRedirectBehaviour({
      preferredLang: 'it',
      browserLang: 'en',
      supportedLangs,
      locale: 'it',
    });
    const differentUnsupportedBrowserLanguageResult = defineRedirectBehaviour({
      preferredLang: 'it',
      browserLang: 'sl',
      supportedLangs,
      locale: 'it',
    });
    expect(sameBrowserLanguageResult).toStrictEqual({});
    expect(differentSupportedBrowserLanguageResult).toStrictEqual({});
    expect(differentUnsupportedBrowserLanguageResult).toStrictEqual({});
  });

  it('should suggest the default language and indicate preference removal when all languages are unsupported', () => {
    const result = defineRedirectBehaviour({
      preferredLang: 'sl',
      browserLang: 'sl',
      supportedLangs,
      locale: 'sl',
    });
    expect(result).toStrictEqual({
      redirect: 'default',
      localStorage: 'delete',
    });
  });
});
