import React, { useRef, useContext } from 'react';

import { facebookPosts } from 'utils/index';
import { I18nContext } from 'context/index';
import { FACEBOOK_LINK } from 'constants/index';
import { useOnScreen } from 'hooks/index';

import styles from './News.scss';

import EmbedTrack from '../../EmbedTrack';
import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';
import { FbIcon } from '../../../icons';

// News now comes straight from the firm's Facebook page.
const NewsSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.head}>
          <SectionLabel dark>{t('news')}</SectionLabel>
          <div className={styles.head__row}>
            <RevealText className={styles.title} text={t('fb_title')} />
            <Reveal delay={0.2} className={styles.head__aside}>
              <p className={styles.lead}>{t('fb_text')}</p>
              <a
                href={FACEBOOK_LINK}
                target="_blank"
                rel="noreferrer"
                className={styles.button}
              >
                <FbIcon />
                <RollText>{t('fb_follow')}</RollText>
              </a>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.1}>
          <EmbedTrack
            dark
            items={facebookPosts}
            label="ACC Accountant — Facebook"
            fallbackHref={FACEBOOK_LINK}
            fallbackText="facebook.com/accaccountantam ↗"
          />
        </Reveal>
      </div>
    </div>
  );
};

export default NewsSection;
