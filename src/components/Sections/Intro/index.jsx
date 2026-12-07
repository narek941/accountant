import React, { useRef, useContext } from 'react';
import classNames from 'classnames';

import { I18nContext } from 'context/index';
import { useOnScreen } from 'hooks/index';

import styles from './Intro.scss';

import Reveal from '../../Reveal';
import SectionLabel from '../../SectionLabel';
import ScrollFillText from '../../ScrollFillText';

const reasons = [
  { id: 'why_1', number: '01' },
  { id: 'why_2', number: '02' },
  { id: 'why_3', number: '03' },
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
