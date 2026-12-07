import React, { useContext } from 'react';
import Head from 'next/head';
import PropTypes from 'prop-types';

import {
  SITE_URL,
  MAIL_LINK,
  FACEBOOK_LINK,
  LINKEDIN_LINK,
  INSTAGRAM_LINK,
  LOCATION_LINK,
  PHONE_NUMBER_LINK,
} from 'constants/index';
import { I18nContext } from 'context/index';
import { HeaderContainer, FooterContainer } from 'containers/index';

import { useTranslation } from '../../../i18n';

const DEFAULT_LANGUAGE = 'am';
const LANGUAGES = [
  { code: 'am', hreflang: 'hy', ogLocale: 'hy_AM' },
  { code: 'ru', hreflang: 'ru', ogLocale: 'ru_RU' },
  { code: 'en', hreflang: 'en', ogLocale: 'en_US' },
];

const languageUrl = (code) =>
  code === DEFAULT_LANGUAGE ? `${SITE_URL}/` : `${SITE_URL}/?lng=${code}`;

const structuredData = (t, url) => ({
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: 'ACC Accountant',
  url,
  logo: `${SITE_URL}/images/og-image.jpg`,
  image: `${SITE_URL}/images/og-image.jpg`,
  description: t('seo_description'),
  email: MAIL_LINK,
  telephone: PHONE_NUMBER_LINK.replace(/\s/g, ''),
  hasMap: LOCATION_LINK,
  address: {
    '@type': 'PostalAddress',
    streetAddress: t('full_address'),
    addressLocality: 'Yerevan',
    addressCountry: 'AM',
  },
  areaServed: 'AM',
  sameAs: [FACEBOOK_LINK, INSTAGRAM_LINK, LINKEDIN_LINK],
});

const HelmetLayout = ({
  children,
  title,
  metaDescription,
  metaImg,
  isErorPage,
}) => {
  const t = useContext(I18nContext);
  const { i18n } = useTranslation();
  const current =
    LANGUAGES.find(({ code }) => code === i18n.language) || LANGUAGES[0];
  const url = languageUrl(current.code);
  const pageTitle = title || t('seo_title');
  const description = metaDescription || t('seo_description');
  const image = metaImg.startsWith('http') ? metaImg : `${SITE_URL}${metaImg}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        {isErorPage ? (
          <meta name="robots" content="noindex" />
        ) : (
          <>
            <link rel="canonical" href={url} />
            {LANGUAGES.map(({ code, hreflang }) => (
              <link
                key={`hreflang-${code}`}
                rel="alternate"
                hrefLang={hreflang}
                href={languageUrl(code)}
              />
            ))}
            <link
              rel="alternate"
              hrefLang="x-default"
              href={languageUrl(DEFAULT_LANGUAGE)}
            />
            <script
              type="application/ld+json"
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData(t, url)),
              }}
            />
          </>
        )}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="ACC Accountant" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content={current.ogLocale} />
        {LANGUAGES.filter(({ code }) => code !== current.code).map(
          ({ code, ogLocale }) => (
            <meta
              key={code}
              property="og:locale:alternate"
              content={ogLocale}
            />
          ),
        )}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <meta name="theme-color" content="#0a1233" />
      </Head>
      {isErorPage || <HeaderContainer />}
      {children}
      {isErorPage || <FooterContainer />}
    </>
  );
};

HelmetLayout.defaultProps = {
  title: '',
  metaImg: '/images/og-image.jpg',
  metaDescription: '',
  isErorPage: false,
};

HelmetLayout.propTypes = {
  title: PropTypes.string,
  metaImg: PropTypes.string,
  children: PropTypes.node.isRequired,
  metaDescription: PropTypes.string,
  isErorPage: PropTypes.bool,
};

export default HelmetLayout;
