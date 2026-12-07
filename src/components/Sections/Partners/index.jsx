import React, { useContext, useRef } from 'react';

import { useOnScreen } from 'hooks/index';
import { partnersList } from 'utils/index';
import { I18nContext } from 'context/index';

import styles from './Partners.scss';

import Marquee from '../../Marquee';
import RevealText from '../../RevealText';
import SectionLabel from '../../SectionLabel';

const PartnersSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  const half = Math.ceil(partnersList.length / 2);
  const rows = [partnersList.slice(0, half), partnersList.slice(half)];

  return (
    <div className={styles.wrapper} ref={ref}>
      <div className="container">
        <div className={styles.head}>
          <SectionLabel>{t('partners')}</SectionLabel>
          <RevealText className={styles.title} text={t('hero_badge')} />
        </div>
      </div>
      <div className={styles.rows}>
        {rows.map((row, rowIndex) => (
          // eslint-disable-next-line react/no-array-index-key
          <Marquee key={rowIndex} reverse={rowIndex === 1} speed={45}>
            {row.map(({ id, img }) => (
              <div key={id} className={styles.logo}>
                <img src={`/${img}`} alt="" loading="lazy" />
              </div>
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
};

export default PartnersSection;
