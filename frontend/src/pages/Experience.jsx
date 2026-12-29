
import { Link } from 'react-router-dom';

const experiences = [
  {
    company: 'Pfizer',
    position: ' Machine Learning Associate, Machine Learning Engineer',
    category: 'Healthcare · Artificial Intelligence',
    description:
      'Applied machine learning and AI to develop intelligent systems, build predictive models, automate workflows, and support data-driven decision-making.',
    image: '/images/pfizer_logo.png',
    link: '/experience/pfizer',
  },
  {
    company: 'Prince William County Service Authority',
    position: 'Engineering Consultant Intern',
    category: 'Environmental · Artificial Intelligence',
    description:
      'Optimized wastewater treatment costs and plant efficiency through predictive modeling, statistical analysis, and Agile project management.',
    image: '/images/pwcsa_logo.png',
    link: '/experience/prince-william-county',
  },
];

export default function Experience() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Section heading */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Professional Background
        </span>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5">
          Experience
        </h1>

        <p className="text-lg text-gray-500 mt-6 max-w-2xl leading-relaxed">
          Professional experiences spanning applied machine learning,
          artificial intelligence, and organizational problem solving.
        </p>
      </div>

      {/* Experience gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-12">

        {experiences.map((experience, index) => (
          <Link
            to={experience.link}
            key={index}
            className="group block"
          >
            {/* Company logo */}
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center p-12">
              <img
                src={experience.image}
                alt={`${experience.company} logo`}
                className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Experience information */}
            <div className="pt-5">
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">
                {experience.category}
              </span>

              <h2 className="text-xl font-semibold text-[#202c3c] mt-2 group-hover:text-slate-500 transition-colors">
                {experience.company}
              </h2>

              <p className="text-sm text-gray-500 leading-relaxed mt-3">
                {experience.description}
              </p>

              <span className="inline-block text-sm font-medium text-[#202c3c] mt-5">
                View Experience →
              </span>
            </div>
          </Link>
        ))}

      </div>
    </main>
  );
}
