/**
 * Expertise areas, shown in this order. Edit this file, not the component.
 * Skills are listed without proficiency levels on purpose.
 */

export const expertise = {
  title: 'Expertise',
  intro: 'The methods and tools behind my work and interests, grouped into four areas.',
};

export const areas = [
  {
    title: 'Machine Learning & Data Science',
    description: 'Exploring data, building models and evaluating how well they work.',
    skills: [
      'Python',
      'Pandas',
      'NumPy',
      'SciPy',
      'Scikit-learn',
      'XGBoost',
      'PyTorch',
      'Machine Learning',
      'Data Analysis',
    ],
  },
  {
    title: 'AI & LLM Engineering',
    description: 'Building applications around language models, retrieval and embeddings.',
    skills: [
      'LangChain',
      'RAG',
      'Embeddings',
      'Vector Databases',
      'OpenAI API',
      'Gemini API',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Data Engineering & Databases',
    description: 'Collecting, processing and storing data so that it is ready to use.',
    skills: [
      'SQL',
      'PostgreSQL',
      'MySQL',
      'PySpark',
      'ETL Pipelines',
      'Data Processing',
      'Web Scraping',
    ],
  },
  {
    title: 'Development & Tools',
    description: 'Turning analysis and models into APIs, applications and reports.',
    skills: ['FastAPI', 'Streamlit', 'Git', 'AWS', 'Power BI', 'Excel'],
  },
];
