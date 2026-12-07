import React, { useContext, useRef } from 'react';

import { I18nContext } from 'context/index';
import { FACEBOOK_LINK } from 'constants/index';
import { useOnScreen, useInView } from 'hooks/index';

import styles from './Facebook.scss';

import Counter from '../../Counter';
import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';
import { FbIcon } from '../../../icons';

// Live posts from the firm's page via Facebook's Page Plugin.
const pluginSrc = `https://www.facebook.com/plugins/page.php?${new URLSearchParams(
  {
    href: FACEBOOK_LINK,
    tabs: 'timeline',
    width: '500',
    height: '680',
    small_header: 'true',
    adapt_container_width: 'true',
    hide_cover: 'false',
    show_facepile: 'false',
  },
).toString()}`;

const FacebookSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);
  const frameRef = useRef(null);
  // Load the embed only when the reader gets near it.
  const showFrame = useInView(frameRef, {
    threshold: 0,
    rootMargin: '400px 0px',
  });

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <SectionLabel>Facebook</SectionLabel>
          <RevealText className={styles.title} text={t('fb_title')} />
          <Reveal as="p" delay={0.15} className={styles.lead}>
            {t('fb_text')}
          </Reveal>
          <Reveal delay={0.25} className={styles.stat}>
            <Counter
              className={styles.stat__value}
              value={5.5}
              decimals={1}
              suffix="K"
            />
            <span>{t('stat_followers')}</span>
          </Reveal>
          <Reveal delay={0.35}>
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

        <Reveal delay={0.1} className={styles.feed}>
          <div ref={frameRef} className={styles.feed__frame}>
            {showFrame && (
              <iframe
                title="ACC Accountant — Facebook"
                src={pluginSrc}
                width="500"
                height="680"
                loading="lazy"
                scrolling="no"
                frameBorder="0"
                allow="encrypted-media; picture-in-picture; web-share"
              />
            )}
            <a
              className={styles.feed__fallback}
              href={FACEBOOK_LINK}
              target="_blank"
              rel="noreferrer"
            >
              facebook.com/accaccountantam ↗
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default FacebookSection;
