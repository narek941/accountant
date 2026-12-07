import React, { useContext, useState, useRef } from 'react';
import Slider from 'react-slick';

import { vacanciesList } from 'utils/index';
import { I18nContext } from 'context/index';
import { useOnScreen } from 'hooks/index';

import Slide from './Slide';
import styles from './Vacancies.scss';
import PrevArrow from './PrevArrow';
import NextArrow from './NextArrow';
import VacanciesForm from './VacanciesForm';

import RevealText from '../../RevealText';
import RollText from '../../RollText';
import SectionLabel from '../../SectionLabel';

const VacanciesSection = () => {
  const t = useContext(I18nContext);
  const [isOpen, setIsOpen] = useState(false);
  const handleBack = () => setIsOpen(false);
  const ref = useRef();
  useOnScreen(ref);

  const headerText = !isOpen ? `${t('vacancies')}` : `${t('apply_for_job')}`;

  const settings = {
    dots: false,
    speed: 500,
    infinite: true,
    className: styles.slider,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 3,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          rows: 1,
        },
      },
    ],
  };

  const renderVacanciesList = vacanciesList.map(
    ({ id, Icon, title, textSteps }) => (
      <Slide key={id} Icon={Icon} title={title} textSteps={textSteps} />
    ),
  );

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.head}>
          <div className={styles.head__text}>
            <SectionLabel>ACC Accountant</SectionLabel>
            <RevealText
              key={headerText}
              className={styles.title}
              text={headerText}
            />
          </div>
          {!isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className={styles.button}
            >
              <RollText>{t('apply')}</RollText>
            </button>
          )}
        </div>
        {!isOpen ? (
          <>
            {vacanciesList.length > 0 ? (
              <Slider {...settings}>{renderVacanciesList}</Slider>
            ) : (
              <p className={styles.empty}>{t('vacancies_empty')}</p>
            )}
            <p className={styles.note}>{t('vacancies_note')}</p>
          </>
        ) : (
          <VacanciesForm handleBack={handleBack} isOpen={isOpen} />
        )}
      </div>
    </div>
  );
};

export default VacanciesSection;
