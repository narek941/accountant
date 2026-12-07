import React, { useContext, useEffect, useState } from 'react';
import classNames from 'classnames';

import {
  MAIL_LINK,
  LOCATION_LINK,
  FACEBOOK_LINK,
  LINKEDIN_LINK,
  INSTAGRAM_LINK,
  PORTFOLIO_LINK,
  PHONE_NUMBER_LINK,
} from 'constants/index';
import { ScrollView } from 'components/index';
import { I18nContext } from 'context/index';
import { navigationList, sectionsList } from 'utils/index';

import styles from './Footer.scss';

import {
  FbIcon,
  ArrowIcon,
  LogoIcon,
  LinkedinIcon,
  InstagramIcon,
} from '../../icons';

const socials = [
  { id: 'facebook', href: FACEBOOK_LINK, Icon: FbIcon, label: 'Facebook' },
  {
    id: 'instagram',
    href: INSTAGRAM_LINK,
    Icon: InstagramIcon,
    label: 'Instagram',
  },
  { id: 'linkedin', href: LINKEDIN_LINK, Icon: LinkedinIcon, label: 'LinkedIn' },
];

const FooterContainer = () => {
  const t = useContext(I18nContext);
  const top = sectionsList[0].id;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className={styles.container}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.brand}>
          <ScrollView link={top} className={styles.logo}>
            <LogoIcon />
          </ScrollView>
          <p>
            {t('hero_title')} <em>{t('hero_title_accent')}</em>
          </p>
          <div className={styles.socials}>
            {socials.map(({ id, href, Icon, label }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className={styles.socials__item}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.column}>
          <p className={styles.column__title}>{t('footer_navigation')}</p>
          {navigationList.map(({ id, name, link }) => (
            <ScrollView key={id} link={link} className={styles.column__link}>
              {t(name)}
            </ScrollView>
          ))}
        </div>

        <div className={styles.column}>
          <p className={styles.column__title}>{t('contacts')}</p>
          <a className={styles.column__link} href={`mailto:${MAIL_LINK}`}>
            {MAIL_LINK}
          </a>
          <a
            className={styles.column__link}
            href={`tel:${PHONE_NUMBER_LINK.replace(/\s/g, '')}`}
          >
            {PHONE_NUMBER_LINK}
          </a>
          <a
            className={styles.column__link}
            href={LOCATION_LINK}
            target="_blank"
            rel="noreferrer"
          >
            {t('full_address')}
          </a>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>{t('copyright')}</p>
        <p>
          Powered by{' '}
          <a href={PORTFOLIO_LINK} target="_blank" rel="noopener noreferrer">
            Narek Kolyan
          </a>
        </p>
      </div>

      <div
        className={classNames(styles.toTop, {
          [styles.toTop_visible]: showTop,
        })}
      >
        <ScrollView link={top} className={styles.toTop__btn}>
          <ArrowIcon aria-label={t('back_to_top')} />
        </ScrollView>
      </div>
    </footer>
  );
};

export default FooterContainer;
