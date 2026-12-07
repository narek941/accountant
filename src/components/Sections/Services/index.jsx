import React, { useContext, useRef } from 'react';

import { servicesList } from 'utils/index';
import { I18nContext } from 'context/index';
import { BECOME_PARTNER_SECTION_ID } from 'constants/index';
import { useOnScreen } from 'hooks/index';

import styles from './Services.scss';

import ScrollView from '../../ScrollView';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';
import Marquee from '../../Marquee';

// Service descriptions are stored as one string with "•" separating the
// points; split them into a numbered list.
const toPoints = (text) =>
  String(text || '')
    .split(/\n?\s*•\s*/)
    .map((item) => item.trim())
    .filter(Boolean);

const pad = (number) => String(number).padStart(2, '0');

const ServicesSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  return (
    <div className={styles.wrapper} ref={ref}>
      <Marquee className={styles.ticker} speed={60}>
        {servicesList.map(({ id, text }) => (
          <span key={id} className={styles.ticker__item}>
            {t(text)}
            <i>✳</i>
          </span>
        ))}
      </Marquee>

      <div className="container">
        <div className={styles.head}>
          <SectionLabel dark>ACC Accountant</SectionLabel>
          <RevealText className={styles.title} text={t('services')} />
        </div>

        <ol className={styles.list}>
          {servicesList.map(({ id, Icon, text, hoverText }, index) => {
            const points = toPoints(t(hoverText));
            return (
              <li
                key={id}
                className={styles.card}
                style={{ '--stack': index }}
              >
                <div className={styles.card__main}>
                  <div className={styles.card__meta}>
                    <SectionLabel dark>{t('service_label')}</SectionLabel>
                    <span className={styles.card__number}>{pad(index + 1)}</span>
                  </div>
                  <h3 className={styles.card__title}>{t(text)}</h3>
                  <ScrollView
                    link={BECOME_PARTNER_SECTION_ID}
                    className={styles.card__btn}
                  >
                    <RollText>{t('becomePartner')}</RollText>
                  </ScrollView>
                </div>

                <div className={styles.card__side}>
                  <span className={styles.card__icon}>
                    <Icon />
                  </span>
                  <p className={styles.card__caption}>{t('what_we_do')}</p>
                  <ul className={styles.card__points}>
                    {points.map((point, pointIndex) => (
                      <li key={point}>
                        <span>{pad(pointIndex + 1)}</span>
                        <p>{point}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default ServicesSection;
