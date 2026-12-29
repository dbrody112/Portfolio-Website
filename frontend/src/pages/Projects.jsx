
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Intelligent Clinical Alarm Triage',
    category: 'Healthcare AI · Wearable Technology',
    description:
      'A wearable sensing and machine learning system designed to prioritize clinical alarms and reduce false positives.',
    image: '/images/medical_alarm.png',
    link: '/projects/alarm-triage',
  },
  {
    title: 'Audit Detection Model',
    category: 'Deep Learning · Finance',
    description:
      'A model built at Pfizer that significantly lowered operational costs',
    image: '/images/pfizer_logo.png',
    link: '/experience/pfizer',
  },
  {
    title: 'Turnover Model',
    category: 'Deep Learning · Human Resources',
    description:
      'A model built at Pfizer that measurably reduced high-impact and regrettable turnover',
    image: '/images/pfizer_logo.png',
    link: '/experience/pfizer',
  },
  {
    title: 'Agentic Drug Repurposing Orchestrator',
    category: 'AI Agents · NLP · Healthcare',
    description:
      'An agentic AI system for discovering, evaluating, and ranking potential drug repurposing candidates through multi-agent collaboration.',
    image: '/images/medications.png',
    link: '/projects/drugrepurposing',
  },
  {
    title: 'Improving EHR Data Imputation',
    category: 'Machine Learning · Healthcare Data Science',
    description:
      'A distribution-based data imputation framework designed to improve data quality and predictive performance in Electronic Health Records (EHRs).',
    image: '/images/ambulance.png',
    link: '/projects/ehr_data_imputation',
  },
  {
    title: 'On Optimizing Confidence Levels for Small Datasets',
    category: 'Deep Learning · Computer Vision',
    description:
      'A modified online hard example mining (OHEM) framework designed to reduce overconfidence and overfitting in deep learning models',
    image: '/images/overfitting_no_bg.png',
    link: '/projects/confidence_levels',
  },
];

export default function Projects() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Section heading */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Selected Work
        </span>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5">
          Projects
        </h1>

        <p className="text-lg text-gray-500 mt-6 max-w-2xl leading-relaxed">
          A collection of research, engineering, and applied AI projects
          exploring intelligent systems and real-world problem solving.
        </p>
      </div>

      {/* Project gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">

        {projects.map((project, index) => (
          <Link
            to={project.link}
            key={index}
            className="group block"
          >
            {/* Project image */}
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Project information */}
            <div className="pt-5">
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">
                {project.category}
              </span>

              <h2 className="text-xl font-semibold text-[#202c3c] mt-2 group-hover:text-slate-500 transition-colors">
                {project.title}
              </h2>

              <p className="text-sm text-gray-500 leading-relaxed mt-3">
                {project.description}
              </p>

              <span className="inline-block text-sm font-medium text-[#202c3c] mt-5">
                View Project →
              </span>
            </div>
          </Link>
        ))}

      </div>
    </main>
  );
}
