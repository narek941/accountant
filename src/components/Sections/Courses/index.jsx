import React, { useState, useContext, useRef } from 'react';
import classNames from 'classnames';

import { useToggle, useOnScreen } from 'hooks/index';
import { I18nContext } from 'context/index';

import styles from './Courses.scss';
import CoursesForm from './CoursesForm';
import CourseContent from './CourseContent';

import Button from '../../Button';
import RevealText from '../../RevealText';
import SectionLabel from '../../SectionLabel';
import { coursesNavigationList } from '../../../utils/index';
import {
  GroupIcon,
  PersonalIcon,
  PriceIcon,
  TimeIcon,
  LessonsIcon,
} from '../../../icons';

const CoursesSection = () => {
  const [isOpen, setIsOpen] = useToggle(false);
  const [active, setActive] = useState(0);
  // Open on the group course: it is the one the firm advertises now.
  const [isGroup, setIsGroup] = useState(true);
  const handleBack = () => setIsOpen();
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);
  const selectedCourse = isGroup
    ? coursesNavigationList[active].groupCourse
    : coursesNavigationList[active].personalCourse;

  const handleToggle = () => {
    setIsGroup(!isGroup);
  };
  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        {isOpen ? (
          <CoursesForm handleBack={handleBack} />
        ) : (
          <>
            <div className={styles.head}>
              <SectionLabel>ACC Accountant</SectionLabel>
              <RevealText
                className={styles.wrapper__title}
                text={t('courses')}
              />
            </div>
            <div className={styles.course}>
              <div className={styles.course__types}>
                {coursesNavigationList.map((type, index) => (
                  <div
                    className={classNames(styles.course__types_tabs, {
                      [styles.course__types_tabs_active]: active === index,
                    })}
                    key={type.id}
                    role="button"
                    onClick={() => setActive(index)}
                  >
                    <span>
                      <type.Icon />
                    </span>
                    <span className={styles.course__types_tabs_title}>
                      {t(type.title)}
                    </span>
                  </div>
                ))}
              </div>

              <div className={styles.course__info}>
                <div className={styles.course__info_tabs}>
                  <div
                    role="button"
                    onClick={handleToggle}
                    className={classNames(styles.course__info_tabs_btn, {
                      [styles.course__info_tabs_btn_active]: isGroup,
                    })}
                  >
                    <span>
                      <GroupIcon />
                    </span>
                    <p>{t('grouped')}</p>
                  </div>
                  <div
                    className={classNames(styles.course__info_tabs_btn, {
                      [styles.course__info_tabs_btn_active]: !isGroup,
                    })}
                    role="button"
                    onClick={handleToggle}
                  >
                    <span>
                      <PersonalIcon />
                    </span>

                    <p>{t('individual')}</p>
                  </div>
                </div>
                <CourseContent course={selectedCourse} />
              </div>

              <div className={styles.course__priceList}>
                <div className={styles.course__priceList_item}>
                  <span>
                    <TimeIcon />
                  </span>
                  <span>{t(selectedCourse?.period)}</span>
                </div>
                <div className={styles.course__priceList_item}>
                  <LessonsIcon />
                  <span>{t(selectedCourse?.lessons)}</span>
                </div>
                <div className={styles.course__priceList_item}>
                  <span>
                    <PriceIcon />
                  </span>
                  <span>{t(selectedCourse?.price)}</span>
                </div>
                {selectedCourse?.highlights && (
                  <ul className={styles.course__priceList_highlights}>
                    {selectedCourse.highlights.map((key) => (
                      <li key={key}>{t(key)}</li>
                    ))}
                  </ul>
                )}
                <Button
                  onClick={setIsOpen}
                  className={styles.course__priceList_login}
                >
                  {t('register')}
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CoursesSection;
