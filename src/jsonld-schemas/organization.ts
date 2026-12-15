import type { Graph, Organization, WithContext } from 'schema-dts'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Barrakudes Begur',
  alternateName: 'Barrakudes de Begur',
  legalName: 'Associació Juvenil Barrakudes',
  url: 'https://barrakudesbegur.org',
  // /logo-barrakudes-begur.png is the old address of this same image; keep it
  // working, since other sites may have saved it.
  logo: 'https://barrakudesbegur.org/marca/barrakudes-begur-logo-amb-fons-taronja.png',
  foundingDate: '2022',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrer Carles de Vilademany i Cruïlles, 6, Local Municipal',
    addressLocality: 'Begur',
    addressRegion: 'Girona',
    postalCode: '17255',
    addressCountry: 'ES',
  },
  location: {
    '@type': 'Place',
    name: 'Begur',
  },
  email: 'hola@barrakudesbegur.org',
  taxID: 'G10808830',
  sameAs: [
    'https://www.instagram.com/barrakudesbegur',
    'https://barrakudesbegur.org',
  ],
} as const satisfies WithContext<Organization>
