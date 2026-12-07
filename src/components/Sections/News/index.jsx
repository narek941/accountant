import React, { useRef, useState, useContext } from 'react';
import classNames from 'classnames';

import { facebookPosts, instagramPosts } from 'utils/index';
import { I18nContext } from 'context/index';
import { FACEBOOK_LINK, INSTAGRAM_LINK } from 'constants/index';
import { useOnScreen } from 'hooks/index';

import styles from './News.scss';

import Counter from '../../Counter';
import EmbedTrack from '../../EmbedTrack';
import Reveal from '../../Reveal';
import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';
import { FbIcon, InstagramIcon } from '../../../icons';

const channels = {
  facebook: {
    name: 'Facebook',
    Icon: FbIcon,
    link: FACEBOOK_LINK,
    items: facebookPosts,
    follow: 'fb_follow',
    fallback: 'facebook.com/accaccountantam ↗',
  },
  instagram: {
    name: 'Instagram',
    Icon: InstagramIcon,
    link: INSTAGRAM_LINK,
    items: instagramPosts,
    follow: 'ig_follow',
    fallback: 'instagram.com/acc__accountant ↗',
  },
};

// News comes straight from the firm's social pages: one section, one
// switch between Facebook and Instagram, so no post shows up twice.
const NewsSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);
  const [active, setActive] = useState('facebook');
  const channel = channels[active];
  const { Icon } = channel;

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.head}>
          <SectionLabel dark>{t('news')}</SectionLabel>
          <div className={styles.head__row}>
            <div className={styles.head__text}>
              <RevealText className={styles.title} text={t('social_title')} />
              <Reveal as="p" delay={0.15} className={styles.lead}>
                {t('fb_text')}
              </Reveal>
            </div>
            <Reveal delay={0.2} className={styles.stats}>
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
            </Reveal>
          </div>
        </div>

        <EmbedTrack
          key={active}
          dark
          items={channel.items}
          label={`ACC Accountant — ${channel.name}`}
          fallbackHref={channel.link}
          fallbackText={channel.fallback}
          toolbar={
            <>
              <div className={styles.tabs} role="tablist">
                {Object.entries(channels).map(
                  ([key, { name, Icon: TabIcon }]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active === key}
                      className={classNames(styles.tab, {
                        [styles.tab_active]: active === key,
                      })}
                      onClick={() => setActive(key)}
                    >
                      <TabIcon />
                      {name}
                    </button>
                  ),
                )}
              </div>
              <a
                href={channel.link}
                target="_blank"
                rel="noreferrer"
                className={styles.button}
              >
                <Icon />
                <RollText>{t(channel.follow)}</RollText>
              </a>
            </>
          }
        />
      </div>
    </div>
  );
};

export default NewsSection;
