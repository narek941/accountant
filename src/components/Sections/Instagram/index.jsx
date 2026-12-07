import React, { useContext, useRef } from 'react';

import { instagramPosts } from 'utils/index';
import { I18nContext } from 'context/index';
import { FACEBOOK_LINK, INSTAGRAM_LINK } from 'constants/index';
import { useOnScreen } from 'hooks/index';

import styles from './Instagram.scss';

import Counter from '../../Counter';
import EmbedTrack from '../../EmbedTrack';
import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';
import { FbIcon, InstagramIcon } from '../../../icons';

// Photos and reels from the firm's Instagram, through Instagram's embeds.
const InstagramSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.head}>
          <div className={styles.text}>
            <SectionLabel>Instagram</SectionLabel>
            <RevealText className={styles.title} text={t('ig_title')} />
            <Reveal as="p" delay={0.15} className={styles.lead}>
              {t('ig_text')}
            </Reveal>
          </div>
          <Reveal delay={0.25} className={styles.aside}>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <Counter
                  className={styles.stat__value}
                  value={5.5}
                  decimals={1}
                  suffix="K"
                />
                <span>{t('stat_followers')}</span>
              </div>
              <div className={styles.stat}>
                <Counter
                  className={styles.stat__value}
                  value={100}
                  suffix="%"
                />
                <span>{t('stat_recommend')}</span>
              </div>
            </div>
            <div className={styles.buttons}>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noreferrer"
                className={styles.button}
              >
                <InstagramIcon />
                <RollText>{t('ig_follow')}</RollText>
              </a>
              <a
                href={FACEBOOK_LINK}
                target="_blank"
                rel="noreferrer"
                className={styles.button__ghost}
              >
                <FbIcon />
                <RollText>Facebook</RollText>
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <EmbedTrack
            items={instagramPosts}
            label="ACC Accountant — Instagram"
            fallbackHref={INSTAGRAM_LINK}
            fallbackText="instagram.com/acc__accountant ↗"
          />
        </Reveal>
      </div>
    </div>
  );
};

export default InstagramSection;
