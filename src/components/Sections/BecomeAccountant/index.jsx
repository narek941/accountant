import React, { useContext, useState, useRef } from 'react';

import { I18nContext } from 'context/index';
import { useOnScreen } from 'hooks/index';

import styles from './BecomeAccountant.scss';
import AccountantForm from './AccountantForm';

import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';
import { LogoIcon } from '../../../icons';

const BecomeAccountantSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleBack = () => setIsOpen(false);
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  return (
    <div className={styles.wrapper} ref={ref}>
      <div className="container">
        <Reveal className={styles.banner}>
          <div className={styles.banner__text}>
            <SectionLabel dark>ACC Accountant</SectionLabel>
            <RevealText className={styles.title} text={t('becomeAccountant')} />
            <p className={styles.subtitle}>{t('mainTitle')}</p>
            {!isOpen && (
              <button
                type="button"
                className={styles.login}
                onClick={() => setIsOpen(true)}
              >
                <RollText>{t('register')}</RollText>
              </button>
            )}
          </div>
          <div className={styles.banner__panel}>
            {isOpen ? (
              <AccountantForm handleBack={handleBack} isOpen={isOpen} />
            ) : (
              <div className={styles.mark}>
                <LogoIcon />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default BecomeAccountantSection;
