import React, { useRef, useContext } from 'react';
import Slider from 'react-slick';

import { newsList } from 'utils/index';
import { I18nContext } from 'context/index';
import { useOnScreen } from 'hooks/index';

import Slide from './Slide';
import styles from './News.scss';
import NextArrow from './NextArrow';
import PrevArrow from './PrevArrow';

import RevealText from '../../RevealText';
import SectionLabel from '../../SectionLabel';

const NewsSection = () => {
  const t = useContext(I18nContext);
  const ref = useRef();
  useOnScreen(ref);

  const settings = {
    dots: false,
    speed: 500,
    infinite: true,
    className: styles.slider,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  const renderNewsList = newsList.map(({ id, img, title, text }) => (
    <Slide key={id} img={img} title={title} text={text} />
  ));

  return (
    <div className={styles.section} ref={ref}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.head}>
          <SectionLabel dark>ACC Accountant</SectionLabel>
          <RevealText className={styles.title} text={t('news')} />
        </div>
        <Slider {...settings}>{renderNewsList}</Slider>
      </div>
    </div>
  );
};

export default NewsSection;
