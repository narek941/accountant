import shortid from 'shortid';

import { ChartIcon } from '../icons';

// Only the course the firm currently runs and advertises (Facebook, Nov 2026).
export const coursesNavigationList = [
  {
    id: shortid.generate(),
    Icon: ChartIcon,
    title: 'introduction_to_accounting',
    groupCourse: {
      content: [
        'introduction_to_accounting_1',
        'introduction_to_accounting_2',
        [
          'introduction_to_accounting_3',
          'introduction_to_accounting_4',
          'introduction_to_accounting_5',
        ],
        'introduction_to_accounting_6',
        'introduction_to_accounting_7',
        [
          'introduction_to_accounting_8',
          'introduction_to_accounting_9',
          'introduction_to_accounting_10',
          'introduction_to_accounting_11',
          'introduction_to_accounting_12',
        ],
        'introduction_to_accounting_13',
        'introduction_to_accounting_14',
        'introduction_to_accounting_15',
        ['introduction_to_accounting_16', 'introduction_to_accounting_17'],
        'introduction_to_accounting_18',
        'introduction_to_accounting_19',
      ],
      period: 'course_introduction_to_accounting_group_period',
      lessons: 'course_introduction_to_accounting_group_lessons',
      price: 'course_introduction_to_accounting_group_price',
      highlights: [
        'course_group_highlight_groups',
        'course_group_highlight_level',
        'course_group_highlight_recordings',
        'course_group_highlight_job',
        'course_group_highlight_trial',
        'course_group_highlight_friend',
        'course_group_highlight_tax',
        'course_group_highlight_ministry',
      ],
    },
    personalCourse: {
      content: [
        'introduction_to_accounting_1',
        'introduction_to_accounting_2',
        [
          'introduction_to_accounting_3',
          'introduction_to_accounting_4',
          'introduction_to_accounting_5',
        ],
        'introduction_to_accounting_6',
        'introduction_to_accounting_7',
        [
          'introduction_to_accounting_8',
          'introduction_to_accounting_9',
          'introduction_to_accounting_10',
          'introduction_to_accounting_11',
          'introduction_to_accounting_12',
        ],
        'introduction_to_accounting_13',
        'introduction_to_accounting_14',
        'introduction_to_accounting_15',
        ['introduction_to_accounting_16', 'introduction_to_accounting_17'],
        'introduction_to_accounting_18',
        'introduction_to_accounting_19',
      ],
      period: 'course_introduction_to_accounting_individual_period',
      lessons: 'course_introduction_to_accounting_individual_lessons',
      price: 'course_introduction_to_accounting_individual_price',
    },
  },
];
