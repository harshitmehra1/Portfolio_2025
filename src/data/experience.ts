/**
 * Professional experience, newest first. Edit this file, not the components.
 *
 * Anything not yet confirmed can be written as { toConfirm: '…' }; it is marked
 * on the page and the build prints a warning while any remain.
 *
 * XtraNet and LaunchLab follow the resume. Landmark Ventures is condensed from
 * the original portfolio (index.html) and awaits confirmation.
 * Keep entries short enough to scan; detail belongs in project case studies.
 * Keep current-employer entries general: no client names, internal systems or
 * implementation details beyond what is approved for publication.
 */

export interface Unconfirmed {
  /** What still needs confirming, e.g. "Company name". */
  toConfirm: string;
  /** A likely value to show meanwhile. Leave out if there is none. */
  suggestion?: string;
}

export type Field = string | Unconfirmed;

export interface Role {
  company: Field;
  title: Field;
  /** "YYYY-MM-DD", "YYYY-MM" or "YYYY". Shown as month and year. */
  from: Field;
  /** Same format as `from`, or "present". Leave out for a single year. */
  to?: string;
  location?: Field;
  /** One sentence on the nature of the work. */
  intro?: string;
  /** Two or three short paragraphs. Wrap key figures in **double asterisks**. */
  paragraphs?: string[];
  tags: string[];
}

export const experience = {
  title: 'Experience',
  intro:
    'Where I have applied data analysis, machine learning and engineering to practical problems.',
};

export const roles: Role[] = [
  {
    company: 'XtraNet Technologies Ltd. (Synergy)',
    title: 'Data Scientist (Level 1)',
    from: '2025-12-16',
    to: 'present',
    location: 'Bhopal, Madhya Pradesh, India',
    intro: 'Applied AI and data engineering, from computer vision to language-model workflows.',
    paragraphs: [
      'Engineered a production-grade face recognition system covering **6,000+ identities** and **30,000+ images**, cutting inference latency from **about 20\u00a0s to 1.6\u00a0s**.',
      'Built OCR document-extraction pipelines with FastAPI, alongside ETL and web-crawling pipelines into PostgreSQL.',
      'Designed phishing detection and sanctions screening workflows using rules, LLMs and external intelligence, and automated social media publishing with n8n, OpenAI, Gemini and Meta APIs.',
    ],
    tags: ['Python', 'OpenCV', 'FAISS', 'FastAPI', 'PostgreSQL', 'LangChain'],
  },
  {
    company: 'LaunchLab',
    title: 'Data Scientist',
    from: '2025-06',
    to: '2025-08',
    location: 'Remote (U.S. startup)',
    intro: 'Machine learning for an AI-driven platform that evaluates startup viability.',
    paragraphs: [
      'Built pipelines to categorize **2M+ products**, segment users and predict satisfaction.',
      'Led **four interns** across machine learning, data engineering and analytics.',
    ],
    tags: ['Scikit-learn', 'TF-IDF', 'AutoML', 'LangChain'],
  },
  {
    company: 'Landmark Ventures',
    title: 'Data Analyst Intern',
    from: '2023',
    location: 'Bhopal, India',
    intro: 'Data analysis for a real estate and construction company.',
    paragraphs: [
      'Analyzed property, sales and customer data.',
      'Built dashboards and reports on property segments, buyer preferences and sales trends.',
    ],
    tags: ['Python', 'SQL', 'Power BI', 'Excel'],
  },
];

/** Work outside the data field, shown quietly below the timeline. */
export const additionalExperience = {
  title: 'Additional Experience',
  roles: [
    {
      title: 'Part-time Barista',
      company: 'Starbucks',
      /** Replace with dates once confirmed. */
      period: 'During MS studies',
      summary:
        'Customer service and teamwork, alongside my MS in Data Science at the University of Arizona.',
    },
  ],
};
