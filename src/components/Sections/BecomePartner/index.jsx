import React, { useContext, useRef } from 'react';

import { useToggle, useOnScreen } from 'hooks/index';
import { I18nContext } from 'context/index';

import styles from './BecomePartner.scss';
import PartnerForm from './PartnerForm';

import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';

const BecomePartnerSection = () => {
  const t = useContext(I18nContext);
  const [isOpen, setIsOpen] = useToggle(false);
  const ref = useRef();
  useOnScreen(ref);
  const handleBack = () => {
    setIsOpen();
  };

  return (
    <div className={styles.wrapper} ref={ref}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.aside}>
          <SectionLabel>{t('partners')}</SectionLabel>
          <RevealText
            className={styles.title}
            text={t('becomePartner')}
          />
          <Reveal as="p" delay={0.2} className={styles.lead}>
            {t('hero_title')} <em>{t('hero_title_accent')}</em>
          </Reveal>
          {!isOpen && (
            <Reveal delay={0.3}>
              <button
                type="button"
                className={styles.login}
                onClick={() => setIsOpen()}
              >
                <RollText>{t('register')}</RollText>
              </button>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15} className={styles.panel}>
          {isOpen ? (
            <PartnerForm handleBack={handleBack} />
          ) : (
            <div className={styles.subtitle}>
              {String(t('secondTitle'))
                .split('\n')
                .map((line) => line.trim())
                .filter((line) => line && line !== '•')
                .map((line, index) => {
                  const isPoint = line.startsWith('•');
                  const text = line.replace(/^•\s*/, '').replace(/\s*•$/, '');
                  return (
                    <p
                      // eslint-disable-next-line react/no-array-index-key
                      key={index}
                      className={
                        isPoint ? styles.subtitle__point : styles.subtitle__line
                      }
                    >
                      {text}
                    </p>
                  );
                })}
            </div>
          )}
        </Reveal>
      </div>
    </div>
  );
};

export default BecomePartnerSection;
