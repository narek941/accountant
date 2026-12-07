import shortid from 'shortid';

import { Vacancies_icon1, Vacancies_icon3, Vacancies_icon4 } from '../icons';

// Open positions, from the firm's latest hiring posts on Instagram and
// Facebook (senior accountant: Feb 2025; administrator and marketer: Aug 2025).
const vacanciesList = [
  {
    id: shortid.generate(),
    Icon: Vacancies_icon3,
    title: 'senior_accountant',
    textSteps: [
      { id: shortid.generate(), text: 'vacancies_senior_accountant_step_one' },
      { id: shortid.generate(), text: 'vacancies_senior_accountant_step_two' },
      {
        id: shortid.generate(),
        text: 'vacancies_senior_accountant_step_three',
      },
      { id: shortid.generate(), text: 'vacancies_senior_accountant_step_four' },
      { id: shortid.generate(), text: 'vacancies_senior_accountant_step_five' },
    ],
  },
  {
    id: shortid.generate(),
    Icon: Vacancies_icon1,
    title: 'administrator',
    textSteps: [
      { id: shortid.generate(), text: 'vacancies_administrator_step_one' },
      { id: shortid.generate(), text: 'vacancies_administrator_step_two' },
      { id: shortid.generate(), text: 'vacancies_administrator_step_three' },
      { id: shortid.generate(), text: 'vacancies_administrator_step_four' },
      { id: shortid.generate(), text: 'vacancies_administrator_step_five' },
    ],
  },
  {
    id: shortid.generate(),
    Icon: Vacancies_icon4,
    title: 'marketer',
    textSteps: [
      { id: shortid.generate(), text: 'vacancies_marketer_step_one' },
      { id: shortid.generate(), text: 'vacancies_marketer_step_two' },
      { id: shortid.generate(), text: 'vacancies_marketer_step_three' },
      { id: shortid.generate(), text: 'vacancies_marketer_step_four' },
      { id: shortid.generate(), text: 'vacancies_marketer_step_five' },
    ],
  },
];

export default vacanciesList;
