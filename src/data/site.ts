/** Site-wide content. Edit text and links here, not inside components. */

/** Base path with a trailing slash, e.g. "/Portfolio_2025/". */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const site = {
  name: 'Harshit Mehra',
  initials: 'HM',
  role: 'Data Scientist / AI Engineer',
  title: 'Harshit Mehra - Data Scientist / AI Engineer',
  description:
    'Portfolio of Harshit Mehra, a Data Scientist / AI Engineer based in India.',
};

export const work = {
  title: 'Selected Work',
  intro:
    'A selection of systems, experiments and engineering work focused on solving practical problems with data and intelligent technology.',
};

/**
 * `id` must match the id of the section it points to. "home", "work" and
 * "experience" exist; the other links start working as each section is built.
 */
export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  headline: ['Building', 'Intelligent', 'Systems'],
  subtitle: 'Data Scientist / AI Engineer based in India.',
  links: {
    resume:
      'https://drive.google.com/file/d/1tGJrZBQ6tTBU3hFgfIlm8mV3zQFZdbwb/view?usp=sharing',
    github: 'https://github.com/harshitmehra1',
  },
};
