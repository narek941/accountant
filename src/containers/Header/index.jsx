import React, { useContext, useEffect, useState } from 'react';
import classNames from 'classnames';
import Router from 'next/router';

import { LanguageDrop, ScrollView, RollText } from 'components/index';
import { I18nContext } from 'context/index';
import { ABOUT_US_SECTION_ID } from 'constants/index';
import { navigationList, languageList, sectionsList } from 'utils/index';

import styles from './Header.scss';

import { i18n } from '../../../i18n';
import { LogoIcon } from '../../icons';

const HeaderContainer = () => {
  const t = useContext(I18nContext);
  const top = sectionsList[0].id;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleFlags = async (code) => {
    // Drop a ?lng= link parameter first, so a reload keeps the language
    // picked here (the switch itself reuses the current address).
    const { pathname, query, asPath } = Router;
    if (query.lng) {
      const rest = { ...query };
      delete rest.lng;
      const hash = asPath.includes('#')
        ? asPath.slice(asPath.indexOf('#'))
        : '';
      const search = new URLSearchParams(rest).toString();
      await Router.replace(
        { pathname, query: rest },
        `${pathname}${search ? `?${search}` : ''}${hash}`,
        { shallow: true, scroll: false },
      );
    }
    await i18n.changeLanguage(code);
    document.documentElement.lang = code === 'am' ? 'hy' : code;
  };

  const renderNavigationLinks = navigationList.map(({ id, name, link }) => (
    <div key={id} role="presentation" onClick={closeMenu}>
      <ScrollView link={link} className={styles.nav__item}>
        {t(name)}
      </ScrollView>
    </div>
  ));

  return (
    <header
      className={classNames(styles.container, {
        [styles.container_scrolled]: isScrolled || isMenuOpen,
      })}
    >
      <div className={`container ${styles.wrapper}`}>
        <ScrollView link={top} className={styles.logo_link}>
          <LogoIcon className={styles.logo} />
        </ScrollView>

        <nav
          className={classNames(styles.nav, {
            [styles.nav_open]: isMenuOpen,
          })}
        >
          {renderNavigationLinks}
        </nav>

        <div className={styles.actions}>
          <LanguageDrop data={languageList} handleFlags={handleFlags} />
          <ScrollView link={ABOUT_US_SECTION_ID} className={styles.cta}>
            <RollText>{t('contact_us')}</RollText>
          </ScrollView>
          <button
            type="button"
            aria-label={t('menu')}
            aria-expanded={isMenuOpen}
            className={classNames(styles.burger, {
              [styles.burger_open]: isMenuOpen,
            })}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderContainer;
