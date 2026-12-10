'use client';

import { Locale } from '@react-components/types/common/Common.types';
import { defineRedirectBehaviour } from '@/lib/localeGuard';
import { Alert, Link, Snackbar } from '@mui/material';
import { useState, useEffect } from 'react';

interface LocaleGuardProps {
  children: React.ReactNode;
  noLocaleSlug: string[];
  locale: Locale;
  defaultLocale: Locale;
  languages: string[];
}

interface RedirectSuggestion {
  url: string;
  locale: Locale;
}

interface RedirectLinkProps {
  onClick: () => void;
  children: React.ReactNode;
}

const RedirectLink = ({ onClick, children }: RedirectLinkProps) => (
  <Link component='button' variant='body1' onClick={onClick}>
    {children}
  </Link>
);

interface Label {
  page: (onClick: () => void) => React.ReactNode;
  homepage: (onClick: () => void) => React.ReactNode;
}

const labels: Record<Locale, Label> = {
  it: {
    page: (onClick) => (
      <>
        Questa pagina è disponibile anche nella tua lingua. Clicca{' '}
        <RedirectLink onClick={onClick}>qui</RedirectLink> per visualizzarla.
      </>
    ),
    homepage: (onClick) => (
      <>
        Questo sito è disponibile anche nella tua lingua. Clicca{' '}
        <RedirectLink onClick={onClick}>qui</RedirectLink> per andare alla
        homepage in italiano.
      </>
    ),
  },
  en: {
    page: (onClick) => (
      <>
        This page is also available in your language. Click{' '}
        <RedirectLink onClick={onClick}>here</RedirectLink> to view it.
      </>
    ),
    homepage: (onClick) => (
      <>
        This website is also available in your language. Click{' '}
        <RedirectLink onClick={onClick}>here</RedirectLink> to go to the English
        homepage.
      </>
    ),
  },
  fr: {
    page: (onClick) => (
      <>
        Cette page est également disponible dans votre langue. Cliquez{' '}
        <RedirectLink onClick={onClick}>ici</RedirectLink> pour la consulter.
      </>
    ),
    homepage: (onClick) => (
      <>
        Ce site est également disponible dans votre langue. Cliquez{' '}
        <RedirectLink onClick={onClick}>ici</RedirectLink> pour accéder à la
        page d&apos;accueil en français.
      </>
    ),
  },
  de: {
    page: (onClick) => (
      <>
        Diese Seite ist auch in Ihrer Sprache verfügbar. Klicken Sie{' '}
        <RedirectLink onClick={onClick}>hier</RedirectLink>, um sie anzuzeigen.
      </>
    ),
    homepage: (onClick) => (
      <>
        Diese Website ist auch in Ihrer Sprache verfügbar. Klicken Sie{' '}
        <RedirectLink onClick={onClick}>hier</RedirectLink>, um zur deutschen
        Startseite zu gelangen.
      </>
    ),
  },
  sl: {
    page: (onClick) => (
      <>
        Ta stran je na voljo tudi v vašem jeziku. Kliknite{' '}
        <RedirectLink onClick={onClick}>tukaj</RedirectLink> za ogled.
      </>
    ),
    homepage: (onClick) => (
      <>
        To spletno mesto je na voljo tudi v vašem jeziku. Kliknite{' '}
        <RedirectLink onClick={onClick}>tukaj</RedirectLink> za prehod na domačo
        stran v slovenščini.
      </>
    ),
  },
};

const isSupportedLocale = (
  value: string | null,
  languages: string[],
): value is Locale => value !== null && languages.includes(value);

export default function LocaleGuard({
  noLocaleSlug,
  children,
  languages,
  locale,
  defaultLocale,
}: LocaleGuardProps) {
  const [redirectSuggestion, setRedirectSuggestion] =
    useState<RedirectSuggestion | null>(null);

  useEffect(() => {
    const preferredLang = localStorage.getItem('preferredLang');
    const browserLang = navigator.language.substring(0, 2).toLowerCase();

    const expectedBehaviour = defineRedirectBehaviour({
      preferredLang,
      browserLang,
      supportedLangs: languages,
      locale,
    });

    if (
      preferredLang !== null &&
      !isSupportedLocale(preferredLang, languages)
    ) {
      localStorage.removeItem('preferredLang');
    }

    const redirect = expectedBehaviour.redirect;

    if (!redirect) {
      setRedirectSuggestion(null);
      return;
    }

    const targetLocale =
      redirect === 'preferred'
        ? preferredLang
        : redirect === 'browser'
          ? browserLang
          : defaultLocale;

    if (!isSupportedLocale(targetLocale, languages)) {
      setRedirectSuggestion(null);
      return;
    }

    const path =
      targetLocale === defaultLocale
        ? noLocaleSlug
        : [targetLocale, ...noLocaleSlug];

    const url = new URL(`/${path.join('/')}`, window.location.origin);
    // eslint-disable-next-line functional/immutable-data
    url.hash = window.location.hash;

    setRedirectSuggestion({
      url: url.toString(),
      locale: targetLocale,
    });
  }, [languages, locale, defaultLocale, noLocaleSlug]);

  useEffect(() => {
    if (!window.location.hash) return;
    const sectionId = window.location.hash.substring(1);
    const sectionElement = document.getElementById(sectionId);
    if (sectionElement) {
      sectionElement.scrollIntoView();
    }
  }, []);

  const handleClose = () => {
    setRedirectSuggestion(null);
  };

  const handleRedirect = () => {
    if (!redirectSuggestion) return;

    if (redirectSuggestion.locale !== defaultLocale) {
      localStorage.setItem('preferredLang', redirectSuggestion.locale);
    } else {
      localStorage.removeItem('preferredLang');
    }

    window.location.replace(redirectSuggestion.url);
  };

  const isHome = noLocaleSlug.length === 0;

  const redirectSuggestionLabel = redirectSuggestion
    ? labels[redirectSuggestion.locale][isHome ? 'homepage' : 'page'](
        handleRedirect,
      )
    : null;

  return (
    <>
      {children}
      <Snackbar
        open={redirectSuggestion !== null}
        autoHideDuration={null}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
      >
        <Alert severity='info' onClose={handleClose}>
          {redirectSuggestionLabel}
        </Alert>
      </Snackbar>
    </>
  );
}
