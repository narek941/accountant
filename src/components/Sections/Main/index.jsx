import React, { useRef, useContext } from 'react';
import dynamic from 'next/dynamic';

import { I18nContext } from 'context/index';
import {
  SERVICES_SECTION_ID,
  BECOME_PARTNER_SECTION_ID,
  BECOME_ACCOUNTANT_SECTION_ID,
} from 'constants/index';
import { useOnScreen } from 'hooks/index';
import { servicesList } from 'utils/index';

import styles from './Main.scss';

import { LogoIcon } from '../../../icons';
import ScrollView from '../../ScrollView';
import RevealText from '../../RevealText';
import Reveal from '../../Reveal';
import RollText from '../../RollText';

// Particles touch `window`, so render them on the client only.
const Canvas = dynamic(() => import('../../../containers/Canvas'), {
  ssr: false,
});

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="9" r="9" fill="currentColor" />
    <path
      d="M5.2 9.3l2.4 2.4 5.2-5.4"
      fill="none"
      stroke="#0a1233"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MainSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  const highlights = servicesList.slice(0, 3);

  return (
    <div className={styles.wrapper} ref={ref}>
      <div className={styles.content}>
        <div className={styles.content__inner}>
          <Reveal>
            <span className={styles.badge}>
              <i />
              {t('hero_badge')}
            </span>
          </Reveal>
          <RevealText
            as="h1"
            className={styles.title}
            text={t('hero_title')}
            accent={t('hero_title_accent')}
          />
          <Reveal as="ul" delay={0.3} className={styles.list}>
            {highlights.map(({ id, text }) => (
              <li key={id}>
                <CheckIcon />
                {t(text)}
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.45} className={styles.actions}>
            <ScrollView
              link={BECOME_PARTNER_SECTION_ID}
              className={styles.btnAccent}
            >
              <RollText>{t('becomePartner')}</RollText>
            </ScrollView>
            <ScrollView
              link={BECOME_ACCOUNTANT_SECTION_ID}
              className={styles.btnGhost}
            >
              <RollText>{t('becomeAccountant')}</RollText>
            </ScrollView>
          </Reveal>
        </div>
      </div>

      <div className={styles.visual}>
        <Canvas className={styles.visual__canvas} />
        <div className={styles.visual__glow} />
        <Reveal delay={0.2} className={styles.visual__card}>
          <LogoIcon className={styles.visual__logo} />
          <p>{t('hero_badge')}</p>
        </Reveal>
        <ScrollView link={SERVICES_SECTION_ID} className={styles.visual__tag}>
          {t('services')} ↓
        </ScrollView>
      </div>

      <div className={styles.strip}>
        {servicesList.slice(3, 6).map(({ id, Icon, text }) => (
          <div key={id} className={styles.strip__item}>
            <span className={styles.strip__icon}>
              <Icon />
            </span>
            <span>{t(text)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainSection;
