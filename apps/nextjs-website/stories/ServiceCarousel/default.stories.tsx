import { Meta, StoryFn } from '@storybook/react';
import { ServiceCarousel } from '@react-components/components';
import { ServiceCarouselProps } from '@react-components/types';
import MarkdownRenderer from '@/components/MarkdownRenderer';

// Define the default export with metadata about your component
const meta: Meta<typeof ServiceCarousel> = {
  title: 'Components/ServiceCarousel/Default',
  component: ServiceCarousel,
};
export default meta;

// Define a "Template" function that sets how args map to rendering
const ServiceCarouselTemplate: StoryFn<ServiceCarouselProps> = (args) => (
  <ServiceCarousel {...args} />
);

export const ServiceCarouselFull: StoryFn<typeof ServiceCarousel> =
  ServiceCarouselTemplate.bind({});
ServiceCarouselFull.args = {
  showDots: true,
  themeVariant: 'SEND',
  title: 'Le funzionalità su IO',
  eyelet: 'FIORE',
  description: MarkdownRenderer({
    markdown:
      'Piattaforma Notifiche digitalizza e semplifica la gestione delle comunicazioni a valore legale. Gli enti mittenti non devono che depositare l’atto da notificare: sarà la piattaforma a occuparsi dell’invio, per via digitale o analogica.',
    locale: 'it',
    defaultLocale: 'it',
    variant: 'body2',
    sx: { '> p': { margin: 0 } },
  }),
  cards: [
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
      description:
        'Con pagoPA integrata nell’app, paghi in modo rapido e sicuro i servizi di tutti gli Enti della Pubblica Amministrazione.',
      image: {
        url: 'https://d2mk0pc4ejgxx6.cloudfront.net/light_icon_45a3f353d1.svg',
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
      description:
        'Con pagoPA integrata nell’app, paghi in modo rapido e sicuro i servizi di tutti gli Enti della Pubblica Amministrazione.',
      image: {
        url: 'https://d2mk0pc4ejgxx6.cloudfront.net/light_icon_45a3f353d1.svg',
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
      description:
        'Con pagoPA integrata nell’app, paghi in modo rapido e sicuro i servizi di tutti gli Enti della Pubblica Amministrazione.',
      image: {
        url: 'https://d2mk0pc4ejgxx6.cloudfront.net/light_icon_45a3f353d1.svg',
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
      description:
        'Con pagoPA integrata nell’app, paghi in modo rapido e sicuro i servizi di tutti gli Enti della Pubblica Amministrazione.',
      image: {
        url: 'https://d2mk0pc4ejgxx6.cloudfront.net/light_icon_45a3f353d1.svg',
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
      description:
        'Con pagoPA integrata nell’app, paghi in modo rapido e sicuro i servizi di tutti gli Enti della Pubblica Amministrazione.',
      image: {
        url: 'https://d2mk0pc4ejgxx6.cloudfront.net/light_icon_45a3f353d1.svg',
      },
    },
  ],
  labels: {
    pagination: 'Paginazione carosello',
    cardNext: 'Card successiva',
    cardPrevious: 'Card precedente',
    goToSlide: (index) => `Vai alla slide ${index + 1}`,
    slideOf: (index, total) => `Slide ${index + 1} di ${total}`,
  },
};

export const ServiceCarouselMinimum: StoryFn<typeof ServiceCarousel> =
  ServiceCarouselTemplate.bind({});
ServiceCarouselMinimum.args = {
  themeVariant: 'SEND',
  title: 'Le funzionalità su IO',
  cards: [
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
    },
    {
      title: 'Funzionalità',
      link: {
        label: 'Scopri funzionalità',
        href: '#',
        ariaLabel: `Scopri funzionalità`,
      },
    },
  ],
  labels: {
    pagination: 'Paginazione carosello',
    cardNext: 'Card successiva',
    cardPrevious: 'Card precedente',
    goToSlide: (index) => `Vai alla slide ${index + 1}`,
    slideOf: (index, total) => `Slide ${index + 1} di ${total}`,
  },
};

export const ServiceCarouselWithoutCardLink: StoryFn<typeof ServiceCarousel> =
  ServiceCarouselTemplate.bind({});
ServiceCarouselWithoutCardLink.args = {
  ...ServiceCarouselMinimum.args,
  cards: [
    {
      title: 'Card senza link',
    },
    ...(ServiceCarouselMinimum.args.cards ?? []),
  ],
};
