import React, { useRef, useContext } from 'react';
import classNames from 'classnames';

import { I18nContext } from 'context/index';
import { useOnScreen } from 'hooks/index';
import { FACEBOOK_LINK } from 'constants/index';

import styles from './Intro.scss';

import Reveal from '../../Reveal';
import SectionLabel from '../../SectionLabel';
import ScrollFillText from '../../ScrollFillText';
import Counter from '../../Counter';

const reasons = [
  { id: 'why_1', number: '01' },
  { id: 'why_2', number: '02' },
  { id: 'why_3', number: '03' },
];

// Figures from the firm's public Facebook page (Dec 2026).
const stats = [
  { id: 'stat_years', value: 7, suffix: '+' },
  { id: 'stat_recommend', value: 100, suffix: '%' },
  { id: 'stat_followers', value: 5.5, decimals: 1, suffix: 'K' },
];

const IntroSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  return (
    <div className={styles.wrapper} ref={ref}>
      <div className="container">
        <div className={styles.head}>
          <SectionLabel>{t('aboutUs')}</SectionLabel>
          <ScrollFillText className={styles.statement} text={t('mainTitle')} />
          <svg
            className={styles.arrow}
            width="14"
            height="120"
            viewBox="0 0 14 120"
            aria-hidden="true"
          >
            <path
              d="M7 0v118M1 112l6 7 6-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className={styles.stats}>
          {stats.map(({ id, value, suffix, decimals }, index) => (
            <Reveal
              key={id}
              delay={index * 0.12}
              className={classNames(styles.stat, {
                [styles.stat_dark]: index === 1,
              })}
            >
              <Counter
                className={styles.stat__value}
                value={value}
                suffix={suffix}
                decimals={decimals}
              />
              <p className={styles.stat__label}>{t(id)}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.fbLink}>
          <a href={FACEBOOK_LINK} target="_blank" rel="noreferrer">
            facebook.com/accaccountantam ↗
          </a>
        </Reveal>

        <Reveal className={styles.why}>
          <SectionLabel>{t('why_us')}</SectionLabel>
        </Reveal>
        <div className={styles.cards}>
          {reasons.map(({ id, number }, index) => (
            <Reveal
              key={id}
              delay={index * 0.12}
              className={classNames(styles.card, {
                [styles.card_dark]: index === 1,
              })}
            >
              <span className={styles.card__number}>{number}</span>
              <h3 className={styles.card__title}>{t(`${id}_title`)}</h3>
              <p className={styles.card__text}>{t(`${id}_text`)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntroSection;
