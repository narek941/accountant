import shortid from 'shortid';

import {
  INTRO_SECTION_ID,
  COURSES_SECTION_ID,
  SERVICES_SECTION_ID,
  BECOME_PARTNER_SECTION_ID,
  BECOME_ACCOUNTANT_SECTION_ID,
} from 'constants/index';

export const navigationList = [
  {
    id: shortid.generate(),
    name: 'aboutUs',
    link: INTRO_SECTION_ID,
  },
  {
    id: shortid.generate(),
    name: 'services',
    link: SERVICES_SECTION_ID,
  },
  {
    id: shortid.generate(),
    name: 'courses',
    link: COURSES_SECTION_ID,
  },
  {
    id: shortid.generate(),
    name: 'becomePartner',
    link: BECOME_PARTNER_SECTION_ID,
  },
  {
    id: shortid.generate(),
    name: 'becomeAccountant',
    link: BECOME_ACCOUNTANT_SECTION_ID,
  },
];
