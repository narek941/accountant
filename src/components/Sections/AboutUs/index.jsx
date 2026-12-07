import React, { useRef, useContext } from 'react';

import {
  MAP_KEY,
  MAIL_LINK,
  LOCATION_LINK,
  PHONE_NUMBER_LINK,
} from 'constants/index';
import { I18nContext } from 'context/index';
import { useOnScreen } from 'hooks/index';

import Map from './Map';
import styles from './AboutUs.scss';
import AboutusForm from './AboutusForm';

import { MailIcon, PhoneIcon, LocationIcon } from '../../../icons';
import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import SectionLabel from '../../SectionLabel';

const AboutUsSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.head}>
          <SectionLabel dark>{t('contacts')}</SectionLabel>
          <RevealText
            className={styles.title}
            text={t('hero_title')}
            accent={t('hero_title_accent')}
          />
          <p className={styles.lead}>{t('contact_text')}</p>
        </div>

        <div className={styles.content}>
          <Reveal className={styles.card}>
            <h3 className={styles.card__title}>{t('contact_us')}</h3>
            <AboutusForm />
          </Reveal>

          <Reveal delay={0.1} className={styles.content__contact}>
            <div className={styles.mapCard}>
              <Map
                mapElement={<div style={{ height: `100%` }} />}
                loadingElement={<div style={{ height: `100%` }} />}
                googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${MAP_KEY}`}
                containerElement={<div className={styles.map} />}
              />
            </div>

            <div className={styles.content__info}>
              <a
                className={styles.content__info__routes}
                href={`mailto:${MAIL_LINK}`}
              >
                <span className={styles.content__info__icon}>
                  <MailIcon />
                </span>
                <span>
                  <small>{t('email')}</small>
                  {MAIL_LINK}
                </span>
              </a>
              <a
                className={styles.content__info__routes}
                href={`tel:${PHONE_NUMBER_LINK.replace(/\s/g, '')}`}
              >
                <span className={styles.content__info__icon}>
                  <PhoneIcon />
                </span>
                <span>
                  <small>{t('phone_number')}</small>
                  +374 44 060619, +374 95 060619
                </span>
              </a>
              <a
                className={styles.content__info__routes}
                href={LOCATION_LINK}
                target="_blank"
                rel="noreferrer"
              >
                <span className={styles.content__info__icon}>
                  <LocationIcon />
                </span>
                <span>
                  <small>{t('address')}</small>
                  {t('full_address')}
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default AboutUsSection;
