/**
 * Qualifications, newest first. The first one is given the most prominence.
 * Edit this file, not the component. Dates are "YYYY-MM".
 */

export interface Degree {
  title: string;
  institution: string;
  location: string;
  from: string;
  to: string;
  score: { label: string; value: string; outOf: string };
  areas?: string[];
}

export const education = {
  title: 'Education',
  intro: 'Graduate study in data science, built on an undergraduate degree in computer science.',
};

export const degrees: Degree[] = [
  {
    title: 'Master of Science in Data Science',
    institution: 'University of Arizona',
    location: 'Tucson, Arizona, USA',
    from: '2023-08',
    to: '2024-12',
    score: { label: 'GPA', value: '3.5', outOf: '4.0' },
    areas: [
      'Machine Learning',
      'Data Mining',
      'Data Analysis and Visualization',
      'Artificial Intelligence',
      'SQL and NoSQL Databases',
      'Healthcare Data Science',
      'Data Ethics',
    ],
  },
  {
    title: 'Bachelor of Technology in Computer Science',
    institution: 'Lakshmi Narain College of Technology (LNCT)',
    location: 'Bhopal, Madhya Pradesh, India',
    from: '2019-09',
    to: '2023-05',
    score: { label: 'CGPA', value: '8.25', outOf: '10' },
  },
];
