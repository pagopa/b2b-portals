import { describe, it, expect, vi } from 'vitest';
import {
  PreviewPageData,
  PageIDs,
  fetchAllPageIDs,
  fetchPageFromID,
  fetchAllPressReleaseIDs,
  fetchPressReleaseFromID,
  PreviewPressReleaseData,
  fetchAllPageSwitchPageIDs,
  fetchPageSwitchPageFromID,
} from '../preview';
import { Config } from '@/AppEnv';

const makeTestAppEnv = () => {
  const config: Config = {
    DEMO_STRAPI_API_TOKEN: 'demoStrapiToken',
    DEMO_STRAPI_API_BASE_URL: 'demoStrapiApiBaseUrl',
    DEMO_STRAPI_FEEDBACK_TOKEN: 'demoFeedbackToken',
    SEND_STRAPI_API_BASE_URL: 'sendStrapiToken',
    SEND_STRAPI_API_TOKEN: 'sendStrapiApiBaseUrl',
    SEND_STRAPI_FEEDBACK_TOKEN: 'sendFeedbackToken',
    APPIO_STRAPI_API_BASE_URL: 'appioStrapiToken',
    APPIO_STRAPI_API_TOKEN: 'appioStrapiApiBaseUrl',
    APPIO_STRAPI_FEEDBACK_TOKEN: 'appioFeedbackToken',
    INTEROP_STRAPI_API_BASE_URL: 'interopStrapiToken',
    INTEROP_STRAPI_API_TOKEN: 'interopStrapiApiBaseUrl',
    INTEROP_STRAPI_FEEDBACK_TOKEN: 'interopFeedbackToken',
    PAGOPA_STRAPI_API_TOKEN: 'pagopaStrapiApiBaseUrl',
    PAGOPA_STRAPI_API_BASE_URL: 'pagopaStrapiToken',
    PAGOPA_STRAPI_FEEDBACK_TOKEN: 'pagopaFeedbackToken',
    WALLET_STRAPI_API_TOKEN: 'walletStrapiApiBaseUrl',
    WALLET_STRAPI_API_BASE_URL: 'walletStrapiToken',
    WALLET_STRAPI_FEEDBACK_TOKEN: 'walletFeedbackToken',
    ENVIRONMENT: 'demo',
    PREVIEW_MODE: undefined,
    PREVIEW_TOKEN: undefined,
    MOCK_BUILD: undefined,
    DEV_MEDIA_LIBRARY_URL: undefined,
  };
  const fetchMock = vi.fn(fetch);
  const appEnv = { config, fetchFun: fetchMock };
  return { appEnv, fetchMock };
};

const pageIDExample = 'docIdExample';

// response examples
const pageIDsResponse: PageIDs = {
  data: [
    {
      documentId: 'docid1',
    },
    {
      documentId: 'docid2',
    },
    {
      documentId: 'docid3',
    },
  ],
};

const pageDataResponse: PreviewPageData = {
  data: {
    locale: 'it',
    sections: [
      {
        __component: 'sections.hero',
        image: null,
        background: null,
        ctaButtons: [],
        storeButtons: {
          hrefGoogle: 'https://play.google.com',
          hrefApple: 'https://apple.com',
          ariaLabelApple: 'Scarica IO su App Store',
          ariaLabelGoogle: 'Scarica IO su Google Play',
        },
        inverse: false,
        sectionID: null,
        size: 'small',
        subtitle: 'subtitle',
        theme: 'light',
        title: 'light',
        titleTag: 'h1',
        link: {
          href: '/',
          label: 'example',
          ariaLabel: 'label',
        },
        customBgColor: null,
      },
    ],
    publishedAt: '2024-11-28T15:14:29.486Z',
    updatedAt: '2024-11-28T15:14:28.486Z',
  },
};

const pressReleaseDataResponse: PreviewPressReleaseData = {
  data: {
    locale: 'it',
    pressRelease: {
      sectionID: null,
      title: 'Press Release Title',
      subtitle: null,
      body: 'Press Release Body',
      date: '2024-10-12',
      backlink: {
        label: 'Torna ai comunicati stampa',
        href: '/',
        ariaLabel: 'label',
      },
      image: null,
      metadata: null,
      paragraphs: [],
    },
    credits: null,
    publishedAt: '2024-11-28T15:14:29.486Z',
    updatedAt: '2024-11-28T15:14:28.486Z',
  },
};

const pageSwitchPageDataResponse: PreviewPageData = {
  data: {
    locale: 'it',
    sections: [
      {
        __component: 'sections.editorial',
        body: 'body',
        ctaButtons: [],
        eyelet: null,
        ariaLabelSection: null,
        image: {
          alternativeText: null,
          formats: null,
          height: 300,
          width: 300,
          mime: 'jpg',
          url: 'url',
        },
        mobileImage: {
          alternativeText: null,
          formats: null,
          height: 300,
          width: 300,
          mime: 'jpg',
          url: 'url-mobile',
        },
        pattern: 'none',
        reversed: false,
        sectionID: null,
        storeButtons: null,
        theme: 'light',
        title: 'title',
        titleTag: 'h1',
        width: 'standard',
        customBgColor: null,
      },
    ],
    publishedAt: '2024-11-28T15:14:29.486Z',
    updatedAt: '2024-11-28T15:14:28.486Z',
  },
};

describe('fetchAllPageIDs', () => {
  it('should call /api/pages including unpublished content', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();
    const { config } = appEnv;

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageIDsResponse),
    } as unknown as Response);

    await fetchAllPageIDs({ ...appEnv, locale: 'it' });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.DEMO_STRAPI_API_BASE_URL}/api/pages?locale=it&pagination[pageSize]=100&status=draft`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.DEMO_STRAPI_API_TOKEN}`,
        },
        cache: 'no-cache',
      },
    );
  });

  it('should parse pageIDs without error', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageIDsResponse),
    } as unknown as Response);

    const actual = fetchAllPageIDs({ ...appEnv, locale: 'it' });

    expect(await actual).toStrictEqual(pageIDsResponse);
  });
});

describe('fetchAllPressReleaseIDs', () => {
  it('should call /api/press-releases including unpublished content', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();
    const { config } = appEnv;

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageIDsResponse),
    } as unknown as Response);

    await fetchAllPressReleaseIDs({ ...appEnv, locale: 'it' });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.DEMO_STRAPI_API_BASE_URL}/api/press-releases?locale=it&pagination[pageSize]=100&status=draft`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.DEMO_STRAPI_API_TOKEN}`,
        },
        cache: 'no-cache',
      },
    );
  });

  it('should parse pageIDs without error', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageIDsResponse),
    } as unknown as Response);

    const actual = fetchAllPressReleaseIDs({ ...appEnv, locale: 'it' });

    expect(await actual).toStrictEqual(pageIDsResponse);
  });
});

describe('fetchAllPageSwitchPageIDs', () => {
  it('should call /api/page-switch-pages including unpublished content', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();
    const { config } = appEnv;

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageIDsResponse),
    } as unknown as Response);

    await fetchAllPageSwitchPageIDs({ ...appEnv, locale: 'it' });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.DEMO_STRAPI_API_BASE_URL}/api/page-switch-pages?locale=it&pagination[pageSize]=100&status=draft`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.DEMO_STRAPI_API_TOKEN}`,
        },
        cache: 'no-cache',
      },
    );
  });

  it('should parse pageIDs without error', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageIDsResponse),
    } as unknown as Response);

    const actual = fetchAllPageSwitchPageIDs({ ...appEnv, locale: 'it' });

    expect(await actual).toStrictEqual(pageIDsResponse);
  });
});

describe('fetchPageFromID', () => {
  it('should call /api/pages/[pageID] including unpublished content', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();
    const { config } = appEnv;

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageDataResponse),
    } as unknown as Response);

    await fetchPageFromID({
      ...appEnv,
      documentID: pageIDExample,
      locale: 'it',
    });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.DEMO_STRAPI_API_BASE_URL}/api/pages/${pageIDExample}?locale=it&status=draft
&populate[1]=sections.ctaButtons,sections.image,sections.mobileImage,sections.background,sections.link,sections.accordionItems,sections.decoration,sections.storeButtons,sections.categories,sections.counter,sections.icon,sections.chips,sections.bottomCTA,sections.ctaButton
&populate[2]=sections.items.links,sections.items.link,sections.items.icon,sections.items.resource,sections.items.thumbnail
&populate[3]=sections.sections.icon,sections.sections.ctaButtons
&populate[4]=sections.sections.content.image,sections.sections.content.mobileImage,sections.sections.content.ctaButtons,sections.sections.content.storeButtons
&populate[5]=sections.video.src,sections.video.previewImage
&populate[6]=sections.steps.icon
&populate[7]=sections.cards.image,sections.cards.link
&populate[8]=sections.text.link
&populate[9]=sections.pages.sections.ctaButtons,sections.pages.sections.image,sections.pages.sections.mobileImage,sections.pages.sections.storeButtons
&populate[10]=sections.pages.sections.items.links,sections.pages.sections.items.icon
&populate[11]=sections.pages.sections.sections.ctaButtons,sections.pages.sections.sections.icon
&populate[12]=sections.firstGroup.logo,sections.secondGroup.logo
&populate[13]=sections.firstGroup.logoMobile,sections.secondGroup.logoMobile
      `,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.DEMO_STRAPI_API_TOKEN}`,
        },
        cache: 'no-cache',
      },
    );
  });

  it('should parse pageData without error', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageDataResponse),
    } as unknown as Response);

    const actual = fetchPageFromID({
      ...appEnv,
      documentID: pageIDExample,
      locale: 'it',
    });

    expect(await actual).toStrictEqual(pageDataResponse);
  });
});

describe('fetchPressReleaseFromID', () => {
  it('should call /api/press-releases/[pageID] including unpublished content', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();
    const { config } = appEnv;

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pressReleaseDataResponse),
    } as unknown as Response);

    await fetchPressReleaseFromID({
      ...appEnv,
      documentID: pageIDExample,
      locale: 'it',
    });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.DEMO_STRAPI_API_BASE_URL}/api/press-releases/${pageIDExample}?locale=it&status=draft
&populate[1]=credits.image
&populate[2]=pressRelease.backlink
&populate[3]=pressRelease.image
&populate[4]=pressRelease.metadata
&populate[5]=pressRelease.paragraphs.cards.icon
&populate[6]=pressRelease.paragraphs.cards.links
&populate[7]=pressRelease.paragraphs.video
&sort[0]=pressRelease.date:desc
        `,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.DEMO_STRAPI_API_TOKEN}`,
        },
        cache: 'no-cache',
      },
    );
  });

  it('should parse pageData without error', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pressReleaseDataResponse),
    } as unknown as Response);

    const actual = fetchPressReleaseFromID({
      ...appEnv,
      documentID: pageIDExample,
      locale: 'it',
    });

    expect(await actual).toStrictEqual(pressReleaseDataResponse);
  });
});

describe('fetchPageSwitchPageFromID', () => {
  it('should call /api/page-switch-pages/[pageID] including unpublished content', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();
    const { config } = appEnv;

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageSwitchPageDataResponse),
    } as unknown as Response);

    await fetchPageSwitchPageFromID({
      ...appEnv,
      documentID: pageIDExample,
      locale: 'it',
    });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.DEMO_STRAPI_API_BASE_URL}/api/page-switch-pages/${pageIDExample}?locale=it&status=draft
&populate[1]=sections.ctaButtons,sections.image,sections.mobileImage,sections.storeButtons
&populate[2]=sections.items.links,sections.items.icon
&populate[3]=sections.sections.ctaButtons,sections.sections.icon
      `,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.DEMO_STRAPI_API_TOKEN}`,
        },
        cache: 'no-cache',
      },
    );
  });

  it('should parse pageData without error', async () => {
    const { appEnv, fetchMock } = makeTestAppEnv();

    fetchMock.mockResolvedValueOnce({
      json: () => Promise.resolve(pageSwitchPageDataResponse),
    } as unknown as Response);

    const actual = fetchPageSwitchPageFromID({
      ...appEnv,
      documentID: pageIDExample,
      locale: 'it',
    });

    expect(await actual).toStrictEqual(pageSwitchPageDataResponse);
  });
});
